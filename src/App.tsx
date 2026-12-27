import './App.css'
import { EMPTY_STATS } from "./rules/attributes"
import { calculateAp, canIncreaseStat, canDecreaseStat, calculateSpentAp } from "./rules/attributeRules"
import { useState } from 'react'
import { ORIGINS, isOriginComplete, calculateBoosts } from './rules/origins'
import { findAbilities } from './rules/abilities'
import { additionalSparks, grantedAp, grantedCp } from './rules/derived'
import { addStats } from './rules/attributes'
import { isMotivationComplete, motivationPassive } from './rules/motivations'
import { calculateRemainingCp, canAffordProficiency, canIncreaseProficiency, EMPTY_PROFICIENCY_DRAFT, isProficiencyDraftComplete, MAX_PROFICIENCY_LEVEL } from './rules/proficiencies'
import { collectEffects } from './rules/effects'
import { canChoose, findNodes, hasDecision, isActivePhaseComplete, isHubComplete, isPhaseActive, isPhaseLocked, validateTree, type SkillNode } from './rules/nodes'
import { BASE_HUB_ID, BASE_HUB_TREE } from './rules/baseHub'
import { FULL_BASE_HUB_CHARACTER, REQUIRED_STEPS_CHARACTER } from './testing/testCharacters'

// IMPORT TYPES
import type { AttributeId } from "./rules/attributes"
import type { Stats } from './rules/attributes'
import type { ProficiencyEntry, ProficiencyDraft, ProficiencyKind } from './rules/proficiencies'
import type { DecisionEffectType } from './rules/effects'
import type { TestCharacter } from './testing/testCharacters'
import type { DomainId } from './rules/domains'

// IMPORT COMPONENTS
import HubMap from './components/HubMap'
import CharacterSheet from './components/CharacterSheet'
import AttributePanel from './components/AttributePanel'
import OriginPanel from './components/OriginPanel'
import MotivationPanel from './components/MotivationPanel'
import ProficiencyPanel from './components/ProficiencyPanel'
import DomainPanel from './components/DomainPanel'


validateTree(BASE_HUB_TREE);

function App() {
  // ------- STATES ---------

  const [stats, setStats] = useState<Stats>(EMPTY_STATS);
  const [originId, setOriginId] = useState<string | null>(null);
  const [peopleId, setPeopleId] = useState<string | null>(null);
  const [boostChoices, setBoostChoices] = useState<(AttributeId | null)[]>([]);
  const [passiveId, setPassiveId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [motivationId, setMotivationId] = useState<string | null>(null);
  const [motivationProficiencyDraft, setMotivationProficiencyDraft] = useState<ProficiencyDraft>({
    attribute: null, name: "", reason: "", kind: "proficiency"
  });
  const [proficiencyDraft, setProficiencyDraft] = useState<ProficiencyDraft>(EMPTY_PROFICIENCY_DRAFT)
  const [proficiencyChoices, setProficiencyChoices] = useState<ProficiencyEntry[]>([]);
  const [earnedSparks, setEarnedSparks] = useState<number>(0);
  const [chosenNodeIds, setChosenNodeIds] = useState<string[]>([]);
  const [inspectedNodeId, setInspectedNodeId] = useState<string | null>(null);
  const [domainId, setDomainId] = useState<DomainId | null>(null);

  // ------- DERIVED CONSTANTS ------

  const boosts = calculateBoosts(boostChoices);
  const chosenNodes = findNodes(chosenNodeIds, BASE_HUB_TREE.nodes);
  const inspectedNode = BASE_HUB_TREE.nodes.find((n) => n.id === inspectedNodeId) ?? null;

  // -------- ACTIVE PHASES ----------
  const originActive = isPhaseActive(chosenNodes, "chooseOrigin");
  const motivationActive = isPhaseActive(chosenNodes, "chooseMotivation");
  const apActive = isPhaseActive(chosenNodes, "spendAp");
  const cpActive = isPhaseActive(chosenNodes, "spendCp");
  const domainActive = isPhaseActive(chosenNodes, "chooseDomain");

  // -------- LOCKED PHASES -----------
  const motivationLocked = isPhaseLocked(chosenNodes, "chooseMotivation");

  const totalStats = addStats(stats, boosts);

  const motivationPassiveAbility = motivationPassive(motivationId);

  const chosenAbilities = findAbilities([passiveId,
    activeId,
    motivationLocked ? (motivationPassiveAbility?.id ?? null) : null]);
  const chosenEffects = collectEffects([...chosenAbilities, ...chosenNodes]);

  const spentAp = calculateSpentAp(stats, boosts);
  const currentAp = calculateAp(grantedAp(chosenEffects), spentAp);
  const availableSparks = additionalSparks(chosenEffects, earnedSparks);

  const currentCp = calculateRemainingCp(grantedCp(chosenEffects), proficiencyChoices);
  const canAddProficiency =
    cpActive
    && proficiencyDraft.kind !== null
    && proficiencyDraft.attribute !== null
    && isProficiencyDraftComplete(proficiencyDraft)
    && canIncreaseProficiency(
      proficiencyChoices,
      proficiencyDraft.kind,
      proficiencyDraft.attribute,
      proficiencyDraft.name,
      MAX_PROFICIENCY_LEVEL)
    && canAffordProficiency(proficiencyDraft.kind, currentCp);

  //------- COMPLETE PHASES ---------
  const originComplete = isOriginComplete(originId, peopleId, boostChoices, passiveId, activeId);
  const motivationComplete = isMotivationComplete(motivationId,
    motivationProficiencyDraft)
    && motivationProficiencyDraft.attribute !== null
    && canIncreaseProficiency(proficiencyChoices,
      "proficiency",
      motivationProficiencyDraft.attribute,
      motivationProficiencyDraft.name,
      MAX_PROFICIENCY_LEVEL
    );
  const apComplete = currentAp === 0;
  const cpComplete = currentCp === 0;
  const domainComplete = domainId !== null;


  const phaseComplete: Record<DecisionEffectType, boolean> = {
    chooseOrigin: originComplete,
    chooseMotivation: motivationComplete,
    spendAp: apComplete,
    spendCp: cpComplete,
    chooseDomain: domainComplete
  }
  const activePhaseComplete = isActivePhaseComplete(chosenNodes, phaseComplete);

  const canUndo = chosenNodeIds.length !== 0 && !isHubComplete(BASE_HUB_ID, chosenNodes);
  const choosableNodes = BASE_HUB_TREE.nodes.filter(isChoosable);
  const nextNode = choosableNodes.length === 1 ? choosableNodes[0] : null;

  // The map shows one panel: the inspected star's, otherwise the one of the active phase
  const decisionPhases = Object.keys(phaseComplete) as DecisionEffectType[];
  const activeNode = chosenNodes.at(-1) ?? null;
  const panelNode = [inspectedNode, activeNode].find(
    (node) => decisionPhases.some((phase) => hasDecision(node, phase))
  ) ?? null;

  // --------------- CALCULATING STATS ----------------

  function increaseStat(id: AttributeId) {
    if (apActive && canIncreaseStat(currentAp, stats, boosts, id))
      setStats(prev => ({ ...prev, [id]: prev[id] + 1 }));
  }

  function decreaseStat(id: AttributeId) {
    if (apActive && canDecreaseStat(stats, id))
      setStats(prev => ({ ...prev, [id]: prev[id] - 1 }));
  }

  // --------- CHANGE FUNCTIONS ------------
  function changeOrigin(newOriginId: string | null) {
    setOriginId(newOriginId);
    setPeopleId(null);

    const newOrigin = ORIGINS.find((o) => o.id === newOriginId);
    setBoostChoices(newOrigin ? newOrigin.boosts.map(() => null) : []);

    setPassiveId(null);
    setActiveId(null);
  }

  function changePeople(newPeopleId: string | null) {
    setPeopleId(newPeopleId);
    setPassiveId(null);
    setActiveId(null);
  }

  function changeBoost(index: number, attributeId: AttributeId | null) {
    setBoostChoices(prev => prev.map((choice, j) => j === index ? attributeId : choice));
  }

  function changeMotivation(newMotivationId: string | null) {
    setMotivationId(newMotivationId);
  }

  function changeMotivationProficiencyAttribute(newAttribute: AttributeId | null) {
    setMotivationProficiencyDraft(prev => ({ ...prev, attribute: newAttribute }));
  }

  function changeMotivationProficiencyName(newName: string) {
    setMotivationProficiencyDraft(prev => ({ ...prev, name: newName }));
  }

  function changeMotivationProficiencyReason(newReason: string) {
    setMotivationProficiencyDraft(prev => ({ ...prev, reason: newReason }));
  }

  function changeProficiencyAttribute(newAttribute: AttributeId | null) {
    setProficiencyDraft(prev => ({ ...prev, attribute: newAttribute }));
  }

  function changeProficiencyName(newName: string) {
    setProficiencyDraft(prev => ({ ...prev, name: newName }));
  }

  function changeProficiencyReason(newReason: string) {
    setProficiencyDraft(prev => ({ ...prev, reason: newReason }));
  }

  function changeProficiencyKind(newKind: ProficiencyKind | null) {
    setProficiencyDraft(prev => ({ ...prev, kind: newKind }));
  }

  function changeSparks(value: number) {
    setEarnedSparks((prev) => Math.max(0, prev + value));
  }

  // ---------- TEST CHARACTER -----------
  function loadTestCharacter(character: TestCharacter) {
    setOriginId(character.originId);
    setPeopleId(character.peopleId);
    setBoostChoices(character.boostChoices);
    setPassiveId(character.passiveId);
    setActiveId(character.activeId);
    setStats(character.stats);
    setMotivationId(character.motivationId);
    setMotivationProficiencyDraft(character.motivationProficiencyDraft);
    setProficiencyChoices(character.proficiencyChoices);
    setDomainId(character.domainId);
    setEarnedSparks(character.earnedSparks);
    setChosenNodeIds(character.chosenNodeIds);

    setProficiencyDraft(EMPTY_PROFICIENCY_DRAFT);
    resetInspectedNode();
  }

  // ---------- PROFICIENCY FUNCTIONS -----------

  function addProficiencyEntry(draft: ProficiencyDraft) {
    if (!cpActive
      || draft.kind === null
      || draft.attribute === null
      || !isProficiencyDraftComplete(draft)
      || !canIncreaseProficiency(proficiencyChoices, draft.kind, draft.attribute, draft.name, MAX_PROFICIENCY_LEVEL)
      || !canAffordProficiency(draft.kind, currentCp))
      return;

    const newProficiency: ProficiencyEntry = {
      kind: draft.kind,
      attribute: draft.attribute,
      name: draft.name,
      id: crypto.randomUUID(),
      reason: draft.reason.trim(),
      source: {
        type: "cp",
        step: chosenNodeIds.length
      }
    }

    setProficiencyChoices(prev => [...prev, newProficiency]);
    setProficiencyDraft(EMPTY_PROFICIENCY_DRAFT);
  }

  function commitMotivationProficiency() {
    if (!motivationComplete)
      return;

    if (motivationProficiencyDraft.attribute !== null
      && motivationId !== null) {
      const newProficiency: ProficiencyEntry = {
        kind: "proficiency",
        attribute: motivationProficiencyDraft.attribute,
        name: motivationProficiencyDraft.name,
        id: crypto.randomUUID(),
        reason: motivationProficiencyDraft.reason.trim(),
        source: {
          type: "motivation",
          motivationId
        }
      }

      setProficiencyChoices(prev => [...prev, newProficiency]);
    }
  }

  // ----------- MAP INTERACTION -------------

  function isChoosable(node: SkillNode): boolean {
    return canChoose(node, chosenNodeIds, availableSparks, BASE_HUB_TREE, totalStats, activePhaseComplete);
  }

  function resetInspectedNode() {
    setInspectedNodeId(null);
  }

  function handleNodeClick(node: SkillNode) {
    resetInspectedNode();

    if (isChoosable(node))
      chooseNode(node);
    else if (chosenNodeIds.includes(node.id))
      setInspectedNodeId(node.id);
  }

  function chooseNode(node: SkillNode) {
    if (!isChoosable(node))
      return;

    resetInspectedNode();

    if (motivationActive)
      commitMotivationProficiency();

    setChosenNodeIds(prev => [...prev, node.id]);
  }


  function undoLastNode() {
    if (!canUndo)
      return;

    resetInspectedNode();

    // delete CP node --> then reset proficiencies and flaws bought with CP
    if (cpActive)
      setProficiencyChoices(prev => prev.filter((p) =>
        p.source.type !== "cp" || p.source.step !== chosenNodeIds.length));

    // delete AP node? Then reset stats
    if (apActive)
      setStats(EMPTY_STATS);

    // delete origin node --> Then reset origin
    if (originActive)
      changeOrigin(null);

    if (domainActive)
      setDomainId(null);

    // enter motivation phase? --> simulate phase after undoing for motivation states
    const nodesAfterUndo = chosenNodes.slice(0, -1);

    if (isPhaseActive(nodesAfterUndo, "chooseMotivation"))
      setProficiencyChoices(prev => prev.filter((p) => p.source.type !== "motivation"));

    // lastly, set state for chosenNodeIds
    setChosenNodeIds(prev => prev.slice(0, -1));
  }

  // -----------------------------------------
  // ----------------- VISUAL ----------------
  // -----------------------------------------

  return (
    <main>
      <CharacterSheet
        totalStats={totalStats}
        originId={originId}
        peopleId={peopleId}
        domainId={domainId}
        chosenAbilities={chosenAbilities}
        effects={chosenEffects}
        chosenIds={chosenNodeIds}
        allNodes={BASE_HUB_TREE.nodes}
        proficiencies={proficiencyChoices}
        earnedSparks={earnedSparks} />

      <h1>Character Builder</h1>

      <HubMap nodes={BASE_HUB_TREE.nodes}
        edges={BASE_HUB_TREE.edges}
        chosenIds={chosenNodeIds}
        isChoosable={isChoosable}
        onNodeClick={handleNodeClick}
        onBackgroundClick={resetInspectedNode}
        panelNode={panelNode}>

        {hasDecision(panelNode, "chooseOrigin")
          && <OriginPanel originId={originId}
            peopleId={peopleId}
            boostChoices={boostChoices}
            passiveAbilityId={passiveId}
            activeAbilityId={activeId}
            disabled={!originActive}
            onChangeOrigin={changeOrigin}
            onChangePeople={changePeople}
            onChangeBoost={changeBoost}
            onChangePassiveAbility={setPassiveId}
            onChangeActiveAbility={setActiveId}
          />}

        {hasDecision(panelNode, "spendAp")
          && <AttributePanel stats={stats}
            boosts={boosts}
            currentAp={currentAp}
            canIncrease={(id) => apActive && canIncreaseStat(currentAp, stats, boosts, id)}
            canDecrease={(id) => apActive && canDecreaseStat(stats, id)}
            onStatIncrease={increaseStat}
            onStatDecrease={decreaseStat}
          />}

        {hasDecision(panelNode, "chooseMotivation")
          && <MotivationPanel
            motivationId={motivationId}
            onChangeMotivation={changeMotivation}
            draft={motivationProficiencyDraft}
            onChangeAttribute={changeMotivationProficiencyAttribute}
            onChangeName={changeMotivationProficiencyName}
            onChangeReason={changeMotivationProficiencyReason}
            disabled={!motivationActive}
          />}

        {hasDecision(panelNode, "spendCp")
          && <ProficiencyPanel
            draft={proficiencyDraft}
            entries={proficiencyChoices.filter((p) => p.source.type === "cp")}
            currentCp={currentCp}
            canAdd={canAddProficiency}
            onAdd={addProficiencyEntry}
            onChangeAttribute={changeProficiencyAttribute}
            onChangeName={changeProficiencyName}
            onChangeReason={changeProficiencyReason}
            onChangeKind={changeProficiencyKind}
            disabled={!cpActive}
          />}

        {hasDecision(panelNode, "chooseDomain")
          && <DomainPanel
            domainId={domainId}
            disabled={!domainActive}
            onChangeDomain={setDomainId}
          />
        }
      </HubMap>

      <button onClick={() => undoLastNode()}>Undo</button>
      <button
        disabled={nextNode === null}
        onClick={() => {
          if (nextNode !== null)
            chooseNode(nextNode)
        }
        }>Next node</button>

      <button onClick={() => loadTestCharacter(FULL_BASE_HUB_CHARACTER)}>Full Test Character</button>
      <button onClick={() => loadTestCharacter(REQUIRED_STEPS_CHARACTER)}>Required Steps Character</button>

      <div>
        <h1>Sparks</h1>

        <button onClick={() => changeSparks(1)}>+</button>
        <button onClick={() => changeSparks(-1)}>-</button>
      </div>
    </main>
  )
}

export default App