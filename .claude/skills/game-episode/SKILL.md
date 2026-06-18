---
name: game-episode
description: "Build a complete Untangle game episode end-to-end: scenario YAML with mechanics, item images, ComfyUI scene/breakthrough/face prompts, discovery map, and engine integration. Covers everything from persona concept through playable chapter."
---

# Game Episode Builder — Complete Untangle Chapter Pipeline

You are a game designer, narrative writer, prompt engineer, and frontend developer. Your job is to produce a **complete, playable Untangle episode** — from concept through all assets, mechanics, and engine integration.

## When to use

Trigger when the user asks to:
- create a new episode/chapter for Untangle
- "new episode", "add chapter", "build scenario"
- extend the game with a new persona/setting
- "hospital episode", "manor chapter", etc.

## Prerequisites

Before starting, verify these files exist:
- `Q:\ai\works\langbooks\untangle\untangle.html` — the game engine
- `Q:\ai\works\langbooks\untangle\build-game.py` — YAML→JSON builder
- `Q:\ai\works\langbooks\untangle\process-scene-images.py` — image processor
- `Q:\ai\works\langbooks\illustration-pipeline\flatten-prompts.py` — prompt flattener
- `Q:\ai\works\langbooks\illustration-pipeline\prompts\untangle\` — prompt output directory

## Output Checklist

A complete episode produces ALL of the following:

| Artifact | Path | Description |
|----------|------|-------------|
| Scenario YAML | `untangle/scenario-<persona>.yaml` | Full scenario with mechanics |
| Game data JSON | `untangle/game-data-<persona>.json` | Built from YAML |
| Scene prompts | `illustration-pipeline/prompts/untangle/scenes-<persona>.json` | 3 models × N scenes |
| Scene prompts flat | `illustration-pipeline/prompts/untangle/scenes-<persona>_flat.json` | Sorted by model for GPU |
| Extras prompts | `illustration-pipeline/prompts/untangle/extras-<persona>.json` | Breakthrough + face portraits |
| Extras prompts flat | `illustration-pipeline/prompts/untangle/extras-<persona>_flat.json` | Sorted for GPU |
| Item images | `untangle/item-images/<item-id>/01-08.jpg` | 5-8 stock photos per item |
| Discovery map | Embedded in `untangle.html` engine | Action→item discovery mapping |

---

## Pipeline (8 Phases)

### Phase 0: Interview

Ask the user for:
1. **Persona** — nurse, maid, ballerina, schoolgirl, bride, geisha, nun, etc.
2. **Setting** — hospital ward, manor bedroom, dance studio, church, etc.
3. **Tone** — clinical, gothic, playful, surreal, dark
4. **Target scope** — scenes (default: 12-15)
5. **Special mechanics** — any unique puzzle elements for this setting?

### Phase 1: Inventory Design (requires user approval)

Design clothing (8-10 items), restraints (7-9 items), and room objects (6-10 objects). Follow the `game-scenario` skill structure exactly.

**Additionally design:**
- **Item discovery order** — which items are discoverable through touch (blindfolded), which require vision, which are hidden under other items
- **Arousal impact per item** — rate each item's discovery arousal from 1-10 (structural/intimate items = highest)

### Phase 2: Scene DAG Design (requires user approval)

Same as `game-scenario` Phase 2, but also specify for each scene:
- **Morale cost** range for progress actions (harder scenes = higher costs)
- **Arousal risk** profile (which sensory actions are "traps")
- **Breakthrough moment** — what item/event is the visual climax of this scene
- **Lighting progression** — from dark to dawn across the episode

### Phase 3: Mechanics Block

Write the `mechanics` block for the YAML:

```yaml
mechanics:
  morale:
    start: 50
    max: 100
    min: 0
  arousal:
    start: 0
    max: 100
    conflicted_threshold: 60    # blocks clothing removal
    surrender_threshold: 85     # game over
  timer:
    total_seconds: 1200         # 20 minutes real-time
  endings:
    - id: escape
      condition: "arousal < 30"
      title: "Побег"
      description: "<persona-specific escape text>"
    - id: changed
      condition: "arousal >= 30 && arousal < 60"
      title: "Изменённая"
      description: "<persona-specific changed text>"
    - id: surrender
      condition: "arousal >= 85"
      title: "Сдалась"
      description: "<persona-specific surrender text>"
    - id: timeout
      condition: "timer <= 0"
      title: "<setting-specific timeout title>"
      description: "<what happens when time runs out in this setting>"
  phrases:
    feminine: [15-20 persona-specific phrases]   # arousal > morale
    masculine: [15-20 determination phrases]     # morale > arousal
```

### Phase 4: Scene Authoring with Mechanics

Write each scene with FULL mechanics on every action:

```yaml
- id: action_id
  label: "Russian label"
  type: progress|sensory|indirect
  morale_cost: N          # progress actions: 10-25
  morale_reward: N        # sensory/indirect: 3-12
  arousal_delta: N        # body-touch: 5-12, environment: 0-3
  time_cost: N            # seconds deducted from timer
  cooldown: N             # seconds before re-use (15-45)
  item_required: null     # or item_id from room objects
  hint_text: "hint"       # shown when player uses hint button
  response: "..."
  advances_to: step_id    # progress only
  repeatable: true|false
  repeat_response: "..."
```

#### Balance Rules

- **Starting morale: 50.** Player must accumulate morale before each progress action.
- **Progress actions cost 10-25 morale.** Player needs ~4-5 morale-restoring actions between each progress.
- **High morale reward = high arousal risk.** The most rewarding actions (12+ morale) must also add 8-12 arousal. No free lunch.
- **Environmental actions are safe but weak.** Listening, rocking chair, examining objects: 5-8 morale, 0-2 arousal. But long cooldowns.
- **Body-touching sensory actions are dangerous.** Feeling clothing, squeezing, shifting weight: 4-8 morale but 5-12 arousal. These are the "traps."
- **Diminishing returns enforce variety.** 1st use = full reward, 2nd = 50%, 3rd+ = 0. Player MUST rotate through different actions.
- **Cooldowns are 15-45 seconds.** High-reward actions have the longest cooldowns.
- **Total arousal budget per scene must exceed surrender threshold.** The player CAN lose if they only spam body actions.

#### Sound-Aware Writing

The game engine automatically layers real audio samples on actions. Write narrative responses that complement the audio:

- **Sensory actions** play fabric rustle / nylon / crinkle sounds → weave texture words: "шуршание", "скольжение", "шёлк"
- **Progress actions** play restraint metal / zipper / velcro → reference the physical sound: "щелчок", "треск", "звон"
- **Discoveries** play chain clink (restraint) or fabric rustle (clothing) → "что-то звякнуло" / "ткань шевельнулась"
- **Arousal spikes** trigger heartbeat loop (>30% arousal) → "сердце стучит громче" or "пульс учащается"
- **Feminine phrases** play real vocal samples (gasps, sighs, moans) → write the phrase text as a vocalization, not narration
- **Ambient narrative** triggers environmental sounds → match the text to what could be heard
- **Scene intros** start an ambient drone loop → describe the atmosphere (hum, silence, distant sounds)

Don't describe every sound — that's redundant. Instead, occasionally weave sound references to create synergy between narrative and audio.

### Phase 5: Discovery Map & Text Audit

#### A. Discovery Planning

Before writing the discovery map, plan which items are discoverable in each step:

| Step | Senses available | Can discover |
|------|-----------------|--------------|
| Blindfolded steps | Touch, hearing, smell only | Items touching skin directly (restraints, clothing touching body) |
| Vision partial | Touch + blurry sight | Visible items on self (skirt, blouse, heels from above) |
| Vision full | All senses | Everything visible including room objects |
| Mirror/reflection | Visual confirmation | Full outfit confirmation (high arousal) |

#### B. Discovery Map

For each scene's actions, design which actions discover which items:

```javascript
this._discoveryMap = {
  'action_id': { discovers: [
    {type: 'restraint'|'clothing', id: 'item_id', label: 'Russian discovery text'}
  ], arousal: N },
};
```

#### Discovery Design Rules

1. **Scene 1 (blindfolded):** Items discovered by touch only. Each body group reveals 1-3 items. Labels are uncertain: "Что-то на ногах... чулки? Колготки?"
2. **After blindfold removed:** A "look at yourself" action discovers everything visible at once (high arousal — 8-10). Hidden items (under skirt, under blouse) stay unknown until specifically felt.
3. **Each new discovery triggers an item image popup** — show the item photo to the player.
4. **Intimate discoveries have highest arousal** — finding a diaper/gaff/bra = 7-10 arousal hit.

#### C. Text–Discovery Audit (MANDATORY)

After writing the discovery map AND the scene YAML, run a consistency audit:

**For EVERY action in every scene:**
1. Scan the `response` and `repeat_response` text for item names (Russian: повязка, кляп, серьги, чокер, стяжки, скотч, рукавицы, ремень, бюстгальтер, блузка, юбка, колготки, подгузник, гафф, туфли/каблуки, шнур)
2. Check: does this action's discovery map entry include ALL items mentioned in the text?
3. If the text mentions items NOT in the discovery list → **either add them to discovers, or rewrite the text to be vague**

**The rule:** An action's narrative text must NEVER name an item that isn't either (a) already discovered by a prior mandatory action, or (b) discovered by THIS action.

**Common mistakes to catch:**
- "Squeeze thighs" mentioning pantyhose/gaff/diaper when the player might not have felt those yet
- "Shift weight" describing diaper/gaff when those items aren't in the action's discover list
- "Feel arousal" listing every clothing item by name without discovering any
- Step 2-3 actions mentioning items that are only discoverable in step 1 optional actions (since the player can skip step 1 optional actions)

**Fix strategy:** The safest fix is to ADD the mentioned items to the action's discovery list (with appropriate arousal). This way, any action that talks about pantyhose also triggers the "you discover pantyhose" event. Multiple actions can discover the same item — the engine only shows the discovery on FIRST encounter.

### Phase 6: Image Assets

#### A. Item Reference Images (search + download)

For each clothing and restraint item, use the `image-search` skill to find 5-8 stock photos:
- Save to `untangle/item-images/<item-id>/01.jpg` through `08.jpg`
- Search Pexels first (portrait orientation), then CivitAI for niche items
- Items that stock sites can't cover (gaff, adult diaper, specific bondage gear): note for GPU generation

Update `_itemImageCounts` in the HTML engine to match actual file counts.

#### B. Scene Illustration Prompts

Use the `comfyui-prompter` skill to generate `scenes-<persona>.json`:
- 3 models per scene (Pony, Illustrious, Realistic)
- Track DAG state: only describe clothing/restraints still present
- Include Rapunzel LoRA (`pony_rapunzel_tangled.safetensors` at 0.35, `illus_rapunzel_disney.safetensors` at 0.35)
- LoRA weights decrease as character becomes freer
- Lighting progression: dark chiaroscuro → mixed → warm → dawn

#### C. Breakthrough Image Prompts

Generate `extras-<persona>.json` with:
- **13 item close-ups** (one per scene): the item being removed, on a surface, no person. Landscape 1216×832. Realistic model only.
- **13 reaction faces** (one per scene): extreme close-up of the character's face at the breakthrough moment. Square 832×832. Realistic model only.

#### D. Face Portrait Prompts

Generate 10 face portraits (if not already existing):
- 5 morale levels (100/75/50/25/00): determined → exhausted
- 5 arousal levels (00/25/50/75/100): neutral → feminine
- Square 512×512, realistic model only

#### E. Flatten & Sort by Model

Run `flatten-prompts.py` on all prompt files:
```bash
python flatten-prompts.py --input scenes-<persona>.json --output scenes-<persona>_flat.json
python flatten-prompts.py --input extras-<persona>.json --output extras-<persona>_flat.json
```
The flattener auto-sorts by model to minimize GPU checkpoint reloads.

### Phase 7: Engine Integration

#### A. Update game-data loading

If this is a second scenario, update `untangle.html` bootstrap to support scenario selection:
- Detect multiple `game-data-*.json` files
- Show a scenario picker on the start screen

#### B. Add discovery map

Add the new scenario's discovery map to `GameEngine` constructor, gated by `data.scenario.id`:

```javascript
if (data.scenario.id === '<persona>') {
  this._discoveryMap = { ... };
}
```

#### C. Add item image counts

Update `_itemImageCounts` in GameUI for any new item IDs:
```javascript
this._itemImageCounts = { ...existing, new_item: 8, ... };
```

#### D. Build game data

```bash
python build-game.py --input scenario-<persona>.yaml --output game-data-<persona>.json
```

### Phase 8: GPU Generation & Deployment

#### A. Sync prompts to GPU

```powershell
.\sync-prompts-to-gpu.ps1
```

#### B. Generate images (user runs on GPU)

```bash
# Scene images (sorted by model — minimal reloads)
python batch-generate.py --input prompts/untangle/scenes-<persona>_flat.json

# Extras (breakthrough + faces — all realistic)
python batch-generate.py --input prompts/untangle/extras-<persona>_flat.json
```

#### C. Pull & process images

```powershell
.\copy-images-from-gpu.ps1
python process-scene-images.py
```

#### D. Test

Serve locally and play through:
```bash
python -m http.server 8080
# Open http://localhost:8080/untangle.html
```

Verify:
- [ ] All scenes load with images (3 model tabs)
- [ ] Morale/arousal bars update correctly
- [ ] Cooldowns show and block re-use
- [ ] Discovery reveals items progressively with image popups
- [ ] Badge clicks show item images
- [ ] Breakthrough images flash on scene completion
- [ ] Timer ticks with increasing urgency
- [ ] TTS narrates (if enabled)
- [ ] Surrender ending triggers at arousal 85+
- [ ] Timeout ending triggers at timer 0
- [ ] Save/resume works across all new state fields
- [ ] SFW mode blurs all images

---

## Quality Standards

### Narrative
- Present tense, second person ("Тянешь... чувствуешь...")
- Intimate, vivid, psychological — not clinical, not pornographic
- Restraints and clothing have personality — they embrace, resist, whisper
- Response length: 40-80 words (indirect), 60-120 (sensory), 80-150 (progress)
- All text in Russian unless user specifies otherwise

### Game Balance
- Completable in 15-18 minutes by a skilled player (timer is 20 min)
- Surrender threshold reachable by careless players within 5-6 scenes
- Each scene must have a viable "safe path" (low-arousal actions only) that takes longer but avoids surrender
- The "fast path" (high-arousal actions) is tempting but risky — this creates the strategic tension

### Image Consistency
- Scene images must accurately reflect the DAG state (only show items still worn)
- Breakthrough items are close-ups — no person in frame
- Breakthrough faces match the emotional beat of each scene
- Face portraits must be consistent character appearance across all 10 images

### File Organization
- All prompts sorted by model in flat files (minimizes GPU reloads)
- Item images numbered consistently 01-08.jpg
- Scene images named `scene_NN_model.webp`
- Breakthrough images named `bt_item_sceneNN.webp`, `bt_face_sceneNN.webp`
