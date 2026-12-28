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
import { allowsFlaws, canChoose, findNodes, hasDecision, isActivePhaseComplete, isHubComplete, isPhaseActive, isPhaseLocked, validateTree, type SkillNode } from './rules/nodes'
import { BASE_HUB_ID, BASE_HUB_TREE } from './rules/baseHub'
import { FULL_BASE_HUB_CHARACTER, REQUIRED_STEPS_CHARACTER } from './testing/testCharacters'
import { createCharacter } from './rules/character'
import { exportCharacter, importCharacter, loadCharacter, loadCharacters, saveToCharacterList } from './storage/characterStorage'

// IMPORT TYPES
import type { AttributeId } from "./rules/attributes"
import type { ProficiencyEntry, ProficiencyDraft, ProficiencyKind } from './rules/proficiencies'
import type { DecisionEffectType } from './rules/effects'
import type { DomainId } from './rules/domains'
import type { Character } from './rules/character'

// IMPORT COMPONENTS
import HubMap from './components/HubMap'
import CharacterSheet from './components/CharacterSheet'
import AttributePanel from './components/AttributePanel'
import OriginPanel from './components/OriginPanel'
import MotivationPanel from './components/MotivationPanel'
import ProficiencyPanel from './components/ProficiencyPanel'
import DomainPanel from './components/DomainPanel'
import RulesPage from './components/RulesPage'

// TEST TREE BEFORE START 
validateTree(BASE_HUB_TREE);

type TabKind = "starMap" | "characterSheet" | "rules";

function App() {
  // ------- STATES ---------

  const [currentTab, setCurrentTab] = useState<TabKind>("starMap");

  const [character, setCharacter] = useState<Character>(createCharacter);
  const { stats,
    originId,
    peopleId,
    boostChoices,
    originPassiveId,
    originActiveId,
    earnedSparks,
    domainId,
    motivationId,
    motivationProficiencyDraft,
    proficiencyChoices,
    chosenNodeIds
  } = character;

  const [proficiencyDraft, setProficiencyDraft] = useState<ProficiencyDraft>(EMPTY_PROFICIENCY_DRAFT)
  const [inspectedNodeId, setInspectedNodeId] = useState<string | null>(null);
  const [savedCharacters, setSavedCharacters] = useState<Character[]>(loadCharacters);

  // ------- DERIVED CONSTANTS ------

  const boosts = calculateBoosts(boostChoices);
  const chosenNodes = findNodes(chosenNodeIds, BASE_HUB_TREE.nodes);
  const inspectedNode = BASE_HUB_TREE.nodes.find((n) => n.id === inspectedNodeId) ?? null;
  const activeNode = chosenNodes.at(-1) ?? null;

  // -------- ACTIVE PHASES ----------
  const originActive = isPhaseActive(chosenNodes, "chooseOrigin");
  const motivationActive = isPhaseActive(chosenNodes, "chooseMotivation");
  const apActive = isPhaseActive(chosenNodes, "spendAp");
  const cpActive = isPhaseActive(chosenNodes, "spendCp");
  const domainActive = isPhaseActive(chosenNodes, "chooseDomain");
  const flawsAllowed = allowsFlaws(activeNode);

  // -------- LOCKED PHASES -----------
  const motivationLocked = isPhaseLocked(chosenNodes, "chooseMotivation");

  const totalStats = addStats(stats, boosts);

  const motivationPassiveAbility = motivationPassive(motivationId);

  const chosenAbilities = findAbilities([originPassiveId,
    originActiveId,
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
    && canAffordProficiency(proficiencyDraft.kind, currentCp)
    && (flawsAllowed || proficiencyDraft.kind !== "flaw");

  //------- COMPLETE PHASES ---------
  const originComplete = isOriginComplete(originId, peopleId, boostChoices, originPassiveId, originActiveId);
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
  const panelNode = [inspectedNode, activeNode].find(
    (node) => decisionPhases.some((phase) => hasDecision(node, phase))
  ) ?? null;

  // --------------- CALCULATING STATS ----------------

  function increaseStat(id: AttributeId) {
    if (apActive && canIncreaseStat(currentAp, stats, boosts, id))
      setCharacter(prev => ({
        ...prev, stats: {
          ...prev.stats,
          [id]: prev.stats[id] + 1
        }
      }));
  }

  function decreaseStat(id: AttributeId) {
    if (apActive && canDecreaseStat(stats, id))
      setCharacter(prev => ({
        ...prev, stats: {
          ...prev.stats,
          [id]: prev.stats[id] - 1
        }
      }));
  }

  // --------- CHANGE FUNCTIONS ------------

  function changeName(newName: string) {
    setCharacter(prev => ({
      ...prev,
      name: newName
    }));
  }

  function changeOrigin(newOriginId: string | null) {
    const newOrigin = ORIGINS.find((o) => o.id === newOriginId);
    setCharacter(prev => ({
      ...prev,
      originId: newOriginId,
      peopleId: null,
      boostChoices: newOrigin ? newOrigin.boosts.map(() => null) : [],
      originPassiveId: null,
      originActiveId: null
    }))
  }

  function changePeople(newPeopleId: string | null) {
    setCharacter(prev => ({
      ...prev,
      peopleId: newPeopleId,
      originPassiveId: null,
      originActiveId: null
    }));
  }

  function changeBoost(index: number, attributeId: AttributeId | null) {
    setCharacter(prev => ({
      ...prev,
      boostChoices: prev.boostChoices.map(
        (choice, j) => j === index ? attributeId : choice
      )
    }));
  }

  function changeMotivation(newMotivationId: string | null) {
    setCharacter(prev => ({ ...prev, motivationId: newMotivationId }));
  }

  function changeMotivationProficiencyAttribute(newAttribute: AttributeId | null) {
    setCharacter(prev => ({
      ...prev,
      motivationProficiencyDraft: { ...prev.motivationProficiencyDraft, attribute: newAttribute }
    }));
  }

  function changeMotivationProficiencyName(newName: string) {
    setCharacter(prev => ({
      ...prev,
      motivationProficiencyDraft: { ...prev.motivationProficiencyDraft, name: newName }
    }));
  }

  function changeMotivationProficiencyReason(newReason: string) {
    setCharacter(prev => ({
      ...prev,
      motivationProficiencyDraft: { ...prev.motivationProficiencyDraft, reason: newReason }
    }));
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
    setCharacter((prev) => ({ ...prev, earnedSparks: Math.max(0, prev.earnedSparks + value) }));
  }

  function changeOriginPassiveAbility(passive: string | null) {
    setCharacter(prev => ({ ...prev, originPassiveId: passive }))
  }

  function changeOriginActiveAbility(active: string | null) {
    setCharacter(prev => ({ ...prev, originActiveId: active }))
  }

  function changeDomain(domain: DomainId | null) {
    setCharacter(prev => ({ ...prev, domainId: domain }));
  }

  // ---------- CHARACTER FUNCTIONS -----------
  function replaceCharacter(character: Character) {
    setCharacter(character);

    setProficiencyDraft(EMPTY_PROFICIENCY_DRAFT);
    resetInspectedNode();
  }

  function handleLoadCharacter() {
    const char = loadCharacter();
    if (char === null)
      return;

    replaceCharacter(char);
  }

  function handleSaveCharacter() {
    saveToCharacterList(character);
    setSavedCharacters(loadCharacters());
  }

  async function handleImportCharacter(file: File | undefined) {
    if (file === undefined)
      return;

    const loaded = await importCharacter(file);
    if (loaded === null)
      return;

    replaceCharacter(loaded);
  }

  // ---------- PROFICIENCY FUNCTIONS -----------

  function addProficiencyEntry(entry: ProficiencyEntry) {
    setCharacter(prev => ({
      ...prev,
      proficiencyChoices: [
        ...prev.proficiencyChoices, entry
      ]
    }));
  }

  function buyProficiency(draft: ProficiencyDraft) {
    if (!cpActive
      || draft.kind === null
      || draft.attribute === null
      || !isProficiencyDraftComplete(draft)
      || !canIncreaseProficiency(proficiencyChoices, draft.kind, draft.attribute, draft.name, MAX_PROFICIENCY_LEVEL)
      || !canAffordProficiency(draft.kind, currentCp)
      || (draft.kind === "flaw" && !flawsAllowed))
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

    addProficiencyEntry(newProficiency);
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

      addProficiencyEntry(newProficiency);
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

    setCharacter(prev => ({
      ...prev,
      chosenNodeIds: [...prev.chosenNodeIds, node.id]
    }));
  }


  function undoLastNode() {
    if (!canUndo)
      return;

    resetInspectedNode();

    // delete CP node --> then reset proficiencies and flaws bought with CP
    if (cpActive)
      setCharacter(prev => ({
        ...prev,
        proficiencyChoices: prev.proficiencyChoices.filter((p) =>
          p.source.type !== "cp" || p.source.step !== chosenNodeIds.length)
      }));


    // delete AP node? Then reset stats
    if (apActive)
      setCharacter(prev => ({ ...prev, stats: EMPTY_STATS }));

    // delete origin node --> Then reset origin
    if (originActive)
      changeOrigin(null);

    if (domainActive)
      changeDomain(null);

    // enter motivation phase? --> simulate phase after undoing for motivation states
    const nodesAfterUndo = chosenNodes.slice(0, -1);

    if (isPhaseActive(nodesAfterUndo, "chooseMotivation"))
      setCharacter(prev => ({
        ...prev,
        proficiencyChoices: prev.proficiencyChoices.filter((p) => p.source.type !== "motivation")
      }));

    // lastly, set state for chosenNodeIds
    setCharacter(prev => ({
      ...prev,
      chosenNodeIds: prev.chosenNodeIds.slice(0, -1)
    }));
  }

  // -----------------------------------------
  // ----------------- VISUAL ----------------
  // -----------------------------------------

  return (
    <main>

      <button onClick={() => setCurrentTab("starMap")}>Star Map</button>
      <button onClick={() => setCurrentTab("characterSheet")}>Character Sheet</button>
      <button onClick={() => setCurrentTab("rules")}>Rules Section</button>

      <p>Current tab: {currentTab}</p>

      {(currentTab === "starMap" || currentTab === "characterSheet") && (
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
      )}

      {currentTab === "starMap" && (
        <>
          <h1>Character Builder</h1>

          <input type="text"
            placeholder="Name the character!"
            value={character.name}
            onChange={(e) => changeName(e.target.value)} />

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
                passiveAbilityId={originPassiveId}
                activeAbilityId={originActiveId}
                disabled={!originActive}
                onChangeOrigin={changeOrigin}
                onChangePeople={changePeople}
                onChangeBoost={changeBoost}
                onChangePassiveAbility={changeOriginPassiveAbility}
                onChangeActiveAbility={changeOriginActiveAbility}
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
                onAdd={buyProficiency}
                onChangeAttribute={changeProficiencyAttribute}
                onChangeName={changeProficiencyName}
                onChangeReason={changeProficiencyReason}
                onChangeKind={changeProficiencyKind}
                flawsAllowed={flawsAllowed}
                disabled={!cpActive}
              />}

            {hasDecision(panelNode, "chooseDomain")
              && <DomainPanel
                domainId={domainId}
                disabled={!domainActive}
                onChangeDomain={changeDomain}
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

          <button onClick={() => replaceCharacter(FULL_BASE_HUB_CHARACTER)}>Full Test Character</button>
          <button onClick={() => replaceCharacter(REQUIRED_STEPS_CHARACTER)}>Required Steps Character</button>
          <button onClick={() => changeSparks(1)}>+1 Spark</button>
          <button onClick={() => changeSparks(-1)}>-1 Spark</button>
          <button onClick={() => handleSaveCharacter()}>Save Character in Local Storage</button>
          <button onClick={() => handleLoadCharacter()}>Load Character</button>
          <button onClick={() => exportCharacter(character)}>Export Character</button>
          <label>
            Import Character
            <input
              type="file"
              accept=".json"
              onChange={(e) => {
                handleImportCharacter(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>

          <ul>
            {savedCharacters.map((c) => (
              <li key={c.id}>
                <button onClick={() => replaceCharacter(c)}>
                  {c.name || "Untitled"}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {currentTab === "rules" && (
        <RulesPage />
      )}
    </main>
  )
}

export default App