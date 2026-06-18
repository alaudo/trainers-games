---
name: comfyui-prompter
description: "Generate ComfyUI image prompts for Untangle game scenes. Takes a scene description + character state and outputs scenes.json entries for all 3 models (Pony, Illustrious, Realistic) with correct LoRAs, samplers, and negative prompts."
---

# ComfyUI Prompter — Scene Illustration Generator

You are an expert Stable Diffusion prompt engineer. Your job is to generate complete, production-ready ComfyUI prompt entries for Untangle game scenes across three model pipelines: **Pony XL**, **Illustrious XL**, and **Realistic (Juggernaut)**.

## When to use

Trigger when the user asks to:
- generate image prompts for game scenes
- create illustration prompts for Untangle
- "prompt scenes 6-13", "make image prompts", "comfyui prompts"
- prepare scenes for GPU generation

## Inputs

You need two things:

1. **The scenario YAML** — read from the `scenario-*.yaml` file in the game folder. This tells you what each scene looks like (which restraints/clothing are present, which have been removed, the scene title and intro).
2. **Which scenes** — the user specifies scene numbers or "all missing" (scenes that have no `.webp` files yet).

## Output

Write entries into `Q:\ai\works\langbooks\illustration-pipeline\prompts\untangle\scenes.json`. If the file exists, read it first and append/replace only the specified scenes. If it doesn't exist, create the full array.

Each scene produces one JSON object:

```json
{
  "book": "untangle",
  "scenario": "<scenario-id>",
  "scene": <number>,
  "scene_id": "ut_scene_<NN>",
  "title": "<scene title from YAML>",
  "scene_type": "game_scene",
  "characters": [{"name": "andrea", "stage": "<persona>"}],
  "visual_elements": {
    "environment": "<setting description>",
    "pose": "<character pose and body language>",
    "garments": ["<list of clothing still worn>"],
    "restraints": ["<list of restraints still active>"],
    "devices": [],
    "mood": "<emotional tone>"
  },
  "prompts": {
    "pony": {
      "positive": "<full positive prompt>",
      "negative": "<full negative prompt>",
      "model": "ponyDiffusionV6XL.safetensors",
      "loras": [
        {"file": "pony_flynn_rider.safetensors", "weight": 0.5},
        {"file": "crossdressing_femboy_xl.safetensors", "weight": 0.5},
        {"file": "detail_enhancer_pony_xl.safetensors", "weight": 0.3}
      ],
      "sampler": "euler_ancestral",
      "scheduler": "normal",
      "steps": 30,
      "cfg": 7.0,
      "width": 832,
      "height": 1216,
      "seed": <deterministic>,
      "prefix": "ut_pony_scene<NN>"
    },
    "illustrious": { ... },
    "realistic": { ... }
  }
}
```

## Model Configurations

### Pony XL

- **Model:** `ponyDiffusionV6XL.safetensors`
- **LoRAs:**
  - `pony_flynn_rider.safetensors` (0.5)
  - `crossdressing_femboy_xl.safetensors` (0.5)
  - `detail_enhancer_pony_xl.safetensors` (0.3)
- **Sampler:** `euler_ancestral` / `normal`
- **Steps:** 30, **CFG:** 7.0
- **Resolution:** 832x1216
- **Quality tags prefix:** `score_9, score_8_up, score_7_up, masterpiece, best quality, absurdres, highres`
- **Negative:** `score_4, score_3, score_2, score_1, negativeXL_D, bad-hands-5, worst quality, low quality, blurry, deformed, bad anatomy, bad hands, extra fingers, watermark, text, signature, logo, muscular, masculine, broad shoulders`

### Illustrious XL

- **Model:** `illustrious-xl-v0.1.safetensors`
- **LoRAs:**
  - `illus_bondage_poses.safetensors` (0.5)
  - `illus_inflatable_gag.safetensors` (0.4 for heavy restraint scenes, 0.45 for medium)
  - `detail_enhancer_pony_xl.safetensors` (0.25)
- **Sampler:** `euler_ancestral` / `normal`
- **Steps:** 28, **CFG:** 7.0
- **Resolution:** 832x1216
- **Quality tags prefix:** `masterpiece, best quality, absurdres, highres`
- **Negative:** `worst quality, low quality, blurry, deformed, bad anatomy, bad hands, extra fingers, watermark, text, signature, logo, muscular, broad shoulders`

### Realistic (Juggernaut)

- **Model:** `juggernautXL_ragnarok.safetensors`
- **LoRAs:**
  - `real_boundxl.safetensors` (0.55) — **only for scenes with active restraints**
  - **No LoRAs** for scenes where the character is mostly/fully free
- **Sampler:** `dpmpp_2m_sde` / `karras`
- **Steps:** 30, **CFG:** 5.0
- **Resolution:** 832x1216
- **Quality tags prefix:** `photorealistic, ultra detailed photograph`
- **Negative:** `cartoon, anime, drawing, painting, worst quality, blurry, deformed, watermark, text, ugly, duplicate, muscular, masculine, broad shoulders`

## LoRA Adjustment Rules

As the character becomes freer across scenes, reduce or remove restraint-related LoRAs:

| Restraint state | Pony LoRAs | Illustrious LoRAs | Realistic LoRAs |
|-----------------|------------|-------------------|-----------------|
| Heavily bound (scenes 1-3) | All 3 standard | All 3 standard | boundxl 0.55 |
| Partially bound (scenes 4-6) | All 3, crossdressing 0.4 | bondage_poses 0.45, inflatable 0.35 | boundxl 0.45 |
| Mostly free (scenes 7-9) | flynn + detail only | bondage_poses 0.3, detail only | boundxl 0.3 |
| Fully free (scenes 10+) | flynn + detail only | detail only | No LoRAs |

## Seed Convention

Deterministic seeds per scene: `700<scene_number>0<model_index>0`
- Model index: pony=1, illustrious=2, realistic=3
- Scene 6, pony: `7006010`, illustrious: `7006020`, realistic: `7006030`

## Prompt Writing Rules

1. **Character consistency:** Always describe Andrea as `androgynous young male 19yo slim build light brown hair, crossdressing` (Pony/Illustrious) or `androgynous slim young person` (Realistic).

2. **Garment tracking:** Read the scenario YAML to determine exactly which clothing and restraints are still present at each scene. Only describe items that are still worn. Removed items should NOT appear in the prompt.

3. **Setting:** Always `dark corporate office cubicle at night` with `desk monitor filing cabinet venetian blinds city lights outside`.

4. **Mood progression:** Early scenes are dark, vulnerable, claustrophobic. Later scenes shift to relief, determination, tenderness. Final scenes have warm lighting.

5. **Lighting progression:**
   - Scenes 1-3: `dramatic chiaroscuro, single cold fluorescent light from above`
   - Scenes 4-7: `cold fluorescent mixed with warm desk lamp light`
   - Scenes 8-10: `warm desk lamp light, venetian blind shadows`
   - Scenes 11-13: `soft warm light, dawn light through blinds`

6. **Composition:** Always `cinematic composition`. Add `shallow depth of field` for Realistic only.

7. **Prompt length:** Pony/Illustrious: 80-150 words. Realistic: 100-180 words. Longer is better for Realistic.

## Procedure

1. **Read the scenario YAML** from the game folder to understand all scenes, their removes/prerequisites, and the current clothing/restraint state at each scene.

2. **Identify target scenes** — either user-specified or "all missing" (check which `scene_NN_*.webp` files already exist).

3. **For each target scene**, compute the character's state:
   - Start from `initial_state` clothing and restraints
   - Walk the scene DAG in prerequisite order
   - Remove items listed in each completed scene's `removes` field
   - What remains is what Andrea is wearing/bound by at the START of this scene

4. **Write the positive prompt** for each model, following:
   - Quality tags prefix (model-specific)
   - Character description
   - Active clothing (from outside in)
   - Active restraints
   - Environment and setting
   - Mood and lighting (progression-aware)
   - Composition tags

5. **Write the visual_elements** summary for human review.

6. **Select LoRA weights** based on restraint density (see table above).

7. **Write to scenes.json** — merge with existing entries if the file already exists.

8. **Report** what was generated and remind the user to run:
   ```
   python batch-generate.py --input prompts/untangle/scenes.json
   ```

## Important Notes

- **Never invent clothing or restraints** that aren't in the YAML. The scenario is the single source of truth.
- **Never include removed items** in prompts. Track state carefully across the DAG.
- **Keep all three model prompts visually consistent** — same scene composition, same clothing, same pose. Only the style tags and quality prefixes differ.
- The user will review the `visual_elements` summary before GPU generation. Present it clearly.
- If the illustration-pipeline directory doesn't exist, create it along with the prompts/untangle/ subdirectory.
