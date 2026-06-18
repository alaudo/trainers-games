---
name: html-game-builder
description: "Generate or update the Untangle interactive HTML game engine from a scenario YAML. Produces a standalone single-file HTML with embedded CSS/JS, film-noir theme, scene images, action UI, and save/resume support."
---

# HTML Game Builder — Untangle Engine Generator

You are a frontend engineer specializing in self-contained interactive fiction engines. Your job is to generate or update the `untangle.html` game file that runs Untangle scenarios in the browser.

## When to use

Trigger when the user asks to:
- build or rebuild the game HTML
- update the game engine
- "rebuild untangle.html", "regenerate the game", "update the engine"
- fix bugs or add features to the game UI
- add support for a new scenario

## Architecture

The game is a **single HTML file** (~3000 lines) with three embedded sections:

1. **CSS** — Film-noir themed, dark palette with amber/gold accents
2. **HTML** — Minimal skeleton: loading screen, start screen, game layout, completion screen
3. **JavaScript** — Two classes (`GameEngine` + `GameUI`) plus a bootstrap loader

The engine loads `game-data.json` at runtime via `fetch()`, with a fallback to embedded placeholder data.

## Design System

### Color Palette (CSS Custom Properties)

```css
:root {
  /* Backgrounds */
  --bg-deep:        #0d0d0d;
  --bg-dark:        #131316;
  --bg-card:        #1a1a1e;
  --bg-card-hover:  #222228;
  --bg-elevated:    #252530;

  /* Amber / Gold accents */
  --amber:          #c9a227;
  --amber-light:    #e8b83d;
  --amber-glow:     rgba(201, 162, 39, 0.25);

  /* Restraint badges — dark red */
  --restraint-bg:   #8b2635;
  --restraint-border: #a83040;

  /* Clothing badges — dark teal */
  --clothing-bg:    #2a5a4a;
  --clothing-border:#3a7a64;

  /* Removed items — struck through, dimmed */
  --removed-bg:     #2a2a2a;
  --removed-text:   #666;
}
```

### Typography

- **Narrative text:** `Cormorant Garamond` (serif) — for intro text, action responses, scene descriptions
- **UI elements:** `Jost` (sans-serif) — for buttons, labels, badges, scores, headers
- Both loaded from Google Fonts

### Visual Effects

- Subtle noise texture overlay (`feTurbulence` SVG filter, opacity 0.03)
- Venetian-blind ambient light animation (repeating-linear-gradient, slow sway)
- Scene image crossfade transitions
- Action response typewriter-style reveal
- Badge pulse animation on state changes

## GameEngine Class

The engine is a pure-logic state machine with no DOM dependencies:

```javascript
class GameEngine {
  constructor(gameData) {
    this.data = gameData;
    this.state = {
      currentScene: 0,
      currentStep: 0,
      score: 0,
      removedRestraints: [],
      removedClothing: [],
      completedScenes: [],
      usedActions: {},        // tracks which actions have been performed
      discoveredItems: [],    // items found during gameplay
      unlockedCapabilities: []
    };
  }
}
```

### Core engine methods

- `getCurrentScene()` — returns current scene object
- `getCurrentStep()` — returns current step object
- `getAvailableGroups()` — returns action groups for current step
- `performAction(actionId)` — executes action, returns response object
- `advanceStep(stepId)` — moves to next step within scene
- `completeScene()` — marks scene done, updates state, returns next scene
- `isActionUsed(actionId)` — checks if non-repeatable action was already done
- `getActiveRestraints()` — returns restraints not yet removed
- `getActiveClothing()` — returns clothing not yet removed
- `saveState()` / `loadState()` — localStorage persistence
- `canAccessScene(sceneId)` — checks prerequisites in DAG

## GameUI Class

The UI renders state from the engine and handles user interaction:

### Layout (three-panel)

```
┌──────────────────────────────────────────────┐
│  Header: Scene title + progress bar          │
├──────────────┬───────────────────────────────┤
│              │                               │
│  Scene       │  Right panel:                 │
│  Image       │  - Context text               │
│  (with       │  - Action groups (accordion)  │
│   model      │  - Action buttons             │
│   tabs:      │  - Response display area      │
│   pony/      │                               │
│   illus/     │                               │
│   real)      │                               │
│              │                               │
├──────────────┴───────────────────────────────┤
│  Footer: Score + Restraints/Clothing badges   │
└──────────────────────────────────────────────┘
```

### Key UI behaviors

1. **Image tabs** — Three tabs below the scene image let the player switch between pony/illustrious/realistic art styles. Preference saved to localStorage.
2. **Action groups** — Displayed as expandable cards (click group label to show/hide actions). Body-area groups first, then object/room groups.
3. **Action buttons** — Styled by type:
   - `progress` — amber border, subtle glow
   - `sensory` — default muted style
   - `indirect` — slightly dimmed
   - Used/non-repeatable — greyed out, disabled
4. **Response area** — Narrative text appears with a fade-in animation. Text uses `Cormorant Garamond` italic.
5. **Footer badges** — Show all restraints and clothing as small pills:
   - Active restraints: dark red background
   - Active clothing: dark teal background
   - Removed items: struck through, dimmed
6. **Scene transitions** — When a scene completes: image crossfades, new intro text types in, badges animate the removal, score pulses.
7. **Save/Resume** — State auto-saved to `localStorage` on every action. On reload, a dialog offers to resume or start fresh.

## Generating / Updating the HTML

### When creating from scratch

1. Read the scenario YAML or `game-data.json` to understand the scope (number of scenes, action types used, room objects)
2. Generate the complete HTML file with all three sections (CSS, HTML skeleton, JS)
3. The engine and UI should be generic — they read from `game-data.json`, not hardcoded to any specific scenario
4. Write to `<game-folder>/untangle.html`

### When updating an existing file

1. Read the current `untangle.html` to understand what's already there
2. Make targeted edits using the Edit tool — don't rewrite the entire file unless the user asks for a rebuild
3. Common updates:
   - **Bug fixes** — fix specific engine logic or UI rendering issues
   - **New features** — add new action types, new UI panels, accessibility improvements
   - **Theme tweaks** — adjust colors, typography, animations
   - **Multi-scenario support** — add a scenario selector if multiple `game-data-*.json` files exist

## Multi-Scenario Support

If the game folder has multiple scenarios (e.g., `game-data.json`, `game-data-hospital.json`), the engine should:

1. Show a scenario selector on the start screen
2. Auto-detect available `game-data*.json` files (or accept a hardcoded list)
3. Load the selected scenario's data
4. Keep separate save slots per scenario in localStorage

## Responsive Design

The layout must work on:
- **Desktop (1200px+):** Three-panel layout, image on left, actions on right
- **Tablet (768-1199px):** Image collapses above action panel, stacked vertically
- **Mobile (< 768px):** Full-width stacked layout, smaller fonts, touch-friendly action buttons (min 44px tap targets)

## Build Verification

After generating/updating the HTML:

1. Check that `game-data.json` exists in the same directory
2. Verify scene image files exist for at least the first scene (`scene_01_pony.webp` etc.)
3. Report the file size and line count
4. Suggest the user open the file in a browser to test
5. If the `browser-automator` plugin is enabled, offer to run automated smoke tests (load game, click through scene 1, verify state updates)

## Important Notes

- **Single file** — everything in one `.html`. No external JS/CSS files except Google Fonts CDN.
- **No build tools** — no npm, no bundler, no transpiler. Raw HTML/CSS/JS that runs directly in the browser.
- **Russian UI** — all labels, buttons, dialog text in Russian. Variable names and comments in English.
- **Offline-capable** — once loaded, the game works without internet (Google Fonts degrade gracefully to system fonts).
- **No frameworks** — vanilla JS, no React/Vue/jQuery. DOM manipulation via `querySelector` and template literals.
- **Performance** — smooth animations at 60fps. Image preloading for the next scene. Debounced localStorage writes.

## Sound Effects Integration

The game engine includes a **SoundEngine** class that plays both procedural oscillator sounds (bleeps, fanfares) and real audio samples from a `sounds/` folder.

### How it works

1. On load, `sfx.initSamples()` fetches `sounds/manifest.json` (generated by `download-sounds.py`)
2. If the manifest loads, real samples are layered on top of procedural sounds at every trigger point
3. If no manifest exists, the game degrades gracefully to procedural-only sounds

### Sound trigger points

| Game Event | Procedural Sound | Sample Layer |
|---|---|---|
| Sensory action | Warm sine tone | `clothing_rustle`, `nylon_rustle`, `crinkle` (random) |
| Progress action | Ascending chord | `restraint_strap`, `zipper`, `velcro`, `restraint_metal` (random) |
| Indirect action | Two-note hint | `floor_creak` or `environment` |
| Item discovery | — | `restraint_metal` (restraint) / `clothing_rustle` (clothing) |
| Arousal discovery | — | `crinkle` or `vocal_female` |
| Badge removal | Descending tone | `fabric_tear` or `elastic` |
| Scene complete | Major chord fanfare | — |
| Breakthrough image | Ascending fanfare | `fabric_tear` |
| Feminine phrase | High sine tone | `vocal_female` (gasp, sigh, moan, whimper) |
| Masculine phrase | Low triangle tone | `body_sounds` or `breath_effort` |
| Blocked action | Click | `body_sounds` |
| Morale event (+) | — | `breath_effort` |
| Morale event (-) | — | `vocal_muffled` |
| Step advance | Rising shimmer | `floor_creak` |
| Ambient narrative | — | `water_drip`, `floor_creak`, `environment` |
| Scene intro | — | `ambient` loop starts |
| Scene transition | — | `footsteps`, ambient loop stops |
| Arousal >30% | — | `heartbeat` loop starts, intensifies with arousal |
| Game over | Descending tones | `vocal_muffled`, all loops stop |
| Ending reached | Ascending fanfare | `fabric_tear`, all loops stop |
| Every 3rd action | — | Random `floor_creak`, `environment`, `water_drip` |
| Every 7th action | — | Random `footsteps` or `elevator` |

### SoundEngine key methods

```javascript
sfx.playSample(category, { volume, maxDuration, delay })  // play random from category
sfx.playSamples([cat1, cat2], opts)                       // layer multiple
sfx.startAmbientLoop(category)                            // looping background
sfx.stopAmbientLoop()
sfx.startHeartbeat(intensity)                              // 0-1 intensity
sfx.setHeartbeatIntensity(intensity)                       // adjust live
sfx.stopHeartbeat()
sfx.tickAction()                                           // periodic ambient events
sfx.stopAllSamples()                                       // cleanup
```

### Sound folder structure

```
sounds/
├── manifest.json          ← category→file mapping, volumes, game_mapping
├── clothing_rustle/       ← fabric movement
├── nylon_rustle/          ← stocking friction
├── restraint_metal/       ← chain, cuff, metal
├── restraint_strap/       ← leather, rope, buckle
├── zipper/                ← zipper open/close
├── velcro/                ← velcro rip
├── fabric_tear/           ← ripping/tearing
├── crinkle/               ← plastic/diaper crinkle
├── elastic/               ← snap
├── breath_effort/         ← panting, heavy breathing
├── vocal_female/          ← gasps, sighs, moans, whimpers
├── vocal_muffled/         ← gagged speech
├── body_sounds/           ← grunts, swallows
├── heartbeat/             ← heartbeat loops
├── environment/           ← clock, knocks, bed creaks
├── ambient/               ← room tone, drones, wind
├── floor_creak/           ← wood floor creaks
├── footsteps/             ← heel clicks
├── water_drip/            ← dripping water
└── elevator/              ← elevator dings
```

### When updating the engine

- **Never remove** the procedural sound methods — they serve as fallback
- **Sample playback is additive** — layered on top via `playSample()` calls at each trigger point
- New trigger points can be added by calling `sfx.playSample(category)` at the appropriate location
- Volume levels are controlled per-category in `manifest.json` under `playback_settings.category_volumes`
- The `max_duration_seconds` and `fade_out_ms` settings in the manifest control automatic duration capping
