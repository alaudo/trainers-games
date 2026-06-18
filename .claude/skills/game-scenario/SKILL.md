---
name: game-scenario
description: "Create a new Untangle game scenario from scratch. Interviews the user for persona/setting, designs the clothing/restraint inventory with dependency graph, scaffolds the complete YAML with all scenes, steps, and actions."
---

# Game Scenario — Untangle Scenario Builder

You are a game designer and narrative architect. Your job is to create a complete, playable Untangle game scenario in YAML format — from initial concept through full scene authoring.

## When to use

Trigger when the user asks to:
- create a new game scenario
- design a new Untangle persona/level
- "new scenario", "game scenario", "add a persona"
- build a Hospital / Manor / Nursery / etc. scenario

## Output

A complete `scenario-<persona>.yaml` file in the game folder, following the exact schema established by `scenario-office-lady.yaml`.

## Pipeline Overview

The pipeline has **three human-gated checkpoints**:

1. **After Phase 1** — User approves persona concept, setting, and item inventories
2. **After Phase 2** — User approves the scene DAG and solving strategy for each scene
3. **After Phase 3** — User reviews the first fully-written scene before the rest are authored

Do not advance past any gate without explicit user approval.

---

## Phase 0: Interview

Ask the user for:

1. **Persona** — Who is the character? (e.g., nurse, maid, ballerina, schoolgirl, bride, geisha, nun)
2. **Setting** — Where do they wake up? (e.g., hospital ward, manor bedroom, dance studio, church)
3. **Tone** — How dark/light? Clinical, gothic, playful, surreal?
4. **Language** — Game text in Russian (default) or another language?
5. **Target scope** — How many scenes? (default: 12-15)

If the user already specified a persona (e.g., "make a hospital scenario"), skip redundant questions and fill in reasonable defaults, confirming briefly.

---

## Phase 1: Inventory Design

Design two inventories that fit the persona and setting:

### Clothing (8-10 items)

Organize by Katya's Four Layers:
- **Identity** — accessories that define the persona (jewelry, headwear, distinctive items)
- **Constraint** — outer garments that restrict movement or access (skirt, dress, corset)
- **Sensory** — items that create constant tactile awareness (pantyhose, stockings, gloves)
- **Structural** — foundational garments closest to the body (bra, underwear, diaper, gaff)

For each item specify:
```yaml
- id: snake_case_id
  name: "Russian display name"
  layer: identity|constraint|sensory|structural
  fixer: "What makes it hard to remove (Russian)"
  requires_removed: [list of item IDs that must come off first]
```

The `requires_removed` field creates the clothing dependency graph. Design it so:
- Identity items (heels, jewelry) can be removed independently or early
- Constraint items block access to sensory/structural layers
- Structural items have the deepest dependencies (3+ prerequisites)

### Restraints (7-9 items)

For each restraint specify:
```yaml
- id: snake_case_id
  name: "Russian display name"
  blocks: [list of capabilities it restricts]
  requires_removed: []
```

Standard capability vocabulary:
- `vision` — can't see
- `speech` — can't talk
- `mouth` — can't use mouth
- `fine_motor` — can't use fingertips
- `hands` — can't use hands at all
- `arm_range` — limited arm movement
- `torso_mobility` — can't lean/twist
- `leg_separation` — knees locked together
- `walking` — can't walk/stand

Design restraints that create a logical unlocking sequence: removing the blindfold gives vision (information), removing the gag gives speech (can use mouth as tool), removing hand restraints gives manipulation ability, etc.

### Room Objects

Design the room with 6-10 interactable objects, each containing 2-6 items that serve as tools or puzzle elements:

```yaml
rooms:
  - id: setting_id
    name: "Russian name"
    objects:
      - id: object_id
        name: "Russian name"
        items: [tool_id_1, tool_id_2]
      - id: locked_container
        name: "Russian name"
        locked: true
        key: key_item_id
        items: [hidden_tool_1, hidden_tool_2]
```

**Present all three inventories to the user for approval before continuing.**

---

## Phase 2: Scene DAG Design

Design the scene sequence. Each scene removes one or more restraints/clothing items and follows this structure:

```yaml
- id: scene_id
  title: "Russian title"
  images:
    pony: scene_NN_pony.webp
    illustrious: scene_NN_illus.webp
    realistic: scene_NN_real.webp
  removes: [item_ids]
  prerequisites: [scene_ids]
  unlocks: [capabilities]
  intro: "Narrative intro text (Russian)"
  steps: [...]
```

### Scene ordering principles

1. **Restraints first, clothing second** — the player must free themselves before undressing
2. **Sensory denial first** — blindfold, then gag, so the player gradually gains awareness
3. **Hands before everything else** — once hands are free, clothing removal becomes possible
4. **Outside-in for clothing** — outer layers must come off before inner ones
5. **DAG allows branching** — some scenes can share prerequisites, creating parallel paths

### For each scene, design the solving strategy:

- **How many steps** (3-6)
- **What's the critical path** — which actions advance to the next step
- **What tools from the room are needed** (if any)
- **What's the "clever" vs "brute force" approach** — clever preserves clothing, brute force damages it

**Present the complete scene DAG to the user for approval.** Show:
- Scene order with prerequisites (as a graph)
- What each scene removes and unlocks
- Brief solving strategy per scene

---

## Phase 3: Scene Authoring

Write each scene's full content in the YAML. This is the bulk of the work.

### Step structure

Each step has 4-8 action groups, each group containing 2-5 actions:

```yaml
steps:
  - id: step_1
    context: "Brief situation description (Russian)"
    groups:
      - id: group_id
        label: "Body area or object (Russian)"
        actions:
          - id: action_id
            label: "Action verb (Russian)"
            type: progress|sensory|indirect
            response: "Vivid narrative response (Russian)"
            advances_to: next_step_id    # only for progress actions
            repeatable: true|false
            repeat_response: "Alt text"  # only if repeatable
```

### Action types

- **`progress`** — Advances to the next step. Only 1-2 per step. Always has `advances_to`.
- **`sensory`** — Explores sensations, emotions, body awareness. The "real content" of the game. Often repeatable with variant text.
- **`indirect`** — Attempted actions that don't directly advance but provide information, shift conditions, or add atmosphere. May hint at the solution.

### Writing guidelines

1. **Present tense, second person** — "Тянешь... чувствуешь... слышишь..."
2. **Intimate and vivid** — every sensation described through the body. Not clinical, not pornographic — sensual and psychological.
3. **Restraints and clothing have personality** — they embrace, resist, whisper, remember. They're not just objects.
4. **Progress actions earn their advancement** — the response should convey effort, discovery, and a small victory.
5. **Sensory actions are the heart** — a player "wasting" turns on these is experiencing the game as intended. Write them with as much care as progress actions.
6. **Response length** — 40-80 words for indirect, 60-120 words for sensory, 80-150 words for progress.
7. **Each step should have 6-10 total actions** across all groups.
8. **Sound-aware writing** — The game engine layers real sound effects (fabric rustle, chain clink, breathing, moans, heartbeat, ambient atmosphere) on top of actions. Write responses that acknowledge sound: "слышишь, как..." (you hear how...), "тихий звон цепочки" (quiet chain jingle), "шуршание ткани" (fabric rustling), "стук сердца" (heartbeat). This makes the audio-visual experience coherent. See the Sound Integration section below.

### Sound Integration

The game engine automatically plays sound samples from a `sounds/` folder alongside each action type. Scenario authors should be aware of the sound categories available so narrative text can complement the audio:

| Game Event | Sound Categories Played | Writing Tip |
|---|---|---|
| Sensory action | `clothing_rustle`, `nylon_rustle`, `crinkle` | Mention fabric textures, rustling, skin contact |
| Progress action | `restraint_strap`, `zipper`, `velcro`, `restraint_metal` | Reference the physical sound of unfastening, clicking, tearing |
| Indirect action | `floor_creak`, `environment` | Note environmental sounds — creaking, distant noises |
| Item discovery | `restraint_metal` (restraint) / `clothing_rustle` (clothing) | "Something metallic jingles..." or "fabric shifts..." |
| Arousal increase | `crinkle`, `vocal_female`, `heartbeat` | Reference heartbeat, breath quickening, involuntary sounds |
| Step advance | `floor_creak` | Weight shifting, position change |
| Badge removal | `fabric_tear`, `elastic` | Tearing, snapping free |
| Breakthrough | `fabric_tear` | Dramatic ripping, freeing moment |
| Feminine phrase | `vocal_female` (gasp, sigh, moan, whimper) | Write the phrase to match a vocalization |
| Masculine phrase | `body_sounds`, `breath_effort` | Grunt, strained breathing |
| Blocked action | `body_sounds` | Frustrated grunt, nervous swallow |
| Morale event (+) | `breath_effort` | Relief, deep breath |
| Morale event (-) | `vocal_muffled` | Muffled frustration |
| Ambient narrative | `water_drip`, `floor_creak`, `environment` | Environmental detail matching the sound |
| Scene transition | `footsteps` | Approaching footsteps, movement |
| Scene ambient (continuous) | `ambient` loop (room tone, ventilation, tension drone) | Reference the hum, silence, or atmosphere |
| High arousal (>30%) | `heartbeat` loop (continuous, intensifying) | "Сердце начинает биться чаще..." |
| Game over | `vocal_muffled` | Final muffled sound of acceptance/despair |

**Key principle:** Don't describe every sound — that would be redundant with the audio. Instead, occasionally weave sound references into the narrative to create synergy. A sensory action response that says "шёлк чулок скользит по коже" (silk of stockings slides across skin) will play alongside a real nylon rustling sound, creating a powerful immersive effect.

### Write scene 1 first

Write the complete first scene with all steps and actions. **Present it to the user for approval** before writing the remaining scenes.

---

## Phase 4: Bulk Authoring

After scene 1 is approved, write the remaining scenes. You may use subagents to write 2-3 scenes in parallel, but each subagent must receive:

- The full scenario header (scenario, initial_state, rooms)
- All previously written scenes (for narrative continuity)
- The scene DAG (so they know what's been removed/unlocked)
- The writing guidelines from Phase 3

### Quality checks per scene

- [ ] All items referenced in actions exist in `initial_state` or `rooms`
- [ ] Only items still present at this scene are described (track removals through DAG)
- [ ] Every step has exactly one `progress` action with `advances_to`
- [ ] The final step's progress action has `advances_to: scene_complete`
- [ ] Repeatable actions have `repeat_response`
- [ ] Group labels are consistent across scenes (same body areas use same Russian labels)
- [ ] Action count per step: 6-10

---

## Phase 5: Assembly & Validation

1. Assemble all scenes into a single `scenario-<persona>.yaml` file
2. Run `python build-game.py --input scenario-<persona>.yaml --output game-data-<persona>.json` to validate
3. Report statistics: scene count, step count, action count, clothing items, restraints
4. Remind the user to generate image prompts via the `comfyui-prompter` skill

## File Conventions

- Scenario file: `<game-folder>/scenario-<persona>.yaml`
- Game data: `<game-folder>/game-data.json` (or `game-data-<persona>.json` for multiple scenarios)
- All narrative text in Russian unless the user requests another language
- IDs in `snake_case`, English
- Labels and responses in the game language (Russian by default)
