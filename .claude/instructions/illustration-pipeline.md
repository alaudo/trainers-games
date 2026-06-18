# Illustration Pipeline

## Overview

Local GPU-accelerated illustration generation for langbooks using Stable Diffusion (ComfyUI) and LTX-Video. Two-machine architecture:

- **This machine** (Q: drive): prompt generation, post-processing, HTML/EPUB building
- **GPU machine** (F: drive): ComfyUI server, image/video generation

## Scripts

All scripts live in `Q:\ai\works\langbooks\illustration-pipeline\` and are synced to `F:\GPU\Image\illustration-pipeline\` via `sync-to-gpu.ps1`.

| Script | Runs on | Purpose |
|--------|---------|---------|
| `generate-scene-prompts.py` | This machine | Parse chapter markdown → JSON prompts (one per section) |
| `generate-illustrations.py` | This machine | Generate prompts from outfits.md (3 per chapter) |
| `batch-generate.py` | GPU machine | Submit prompts to ComfyUI API, track progress |
| `generate-videos.py` | GPU machine | Generate video clips from images via LTX-Video |
| `post-process-images.py` | This machine | Convert PNG→WebP, rename, copy to book's images/ folder |
| `download-models.ps1` | GPU machine | Download Pony XL + LoRAs from CivitAI/HuggingFace |
| `download-illustrious.ps1` | GPU machine | Download Illustrious XL checkpoint |
| `start.ps1` | GPU machine | Launch ComfyUI server |
| `install.ps1` | GPU machine | Install ComfyUI + venv + custom nodes |
| `sync-to-gpu.ps1` | This machine | Copy all scripts to GPU via \\tsclient\F |
| `copy-images.ps1` | This machine | Copy generated images from GPU via \\tsclient\F |

## Workflow

### 1. Generate Prompts (this machine)
```bash
cd Q:/ai/works/langbooks/illustration-pipeline
python generate-scene-prompts.py --arc factory --dreams-only
# Output: prompts/controlled-dreaming-scenes/all_scenes.json
```

### 2. Sync to GPU
```bash
powershell.exe -NoProfile -ExecutionPolicy Bypass -File sync-to-gpu.ps1
```

### 3. Generate Images (GPU machine)
```powershell
python batch-generate.py --input F:\GPU\Image\illustration-pipeline\prompts\controlled-dreaming-scenes\all_scenes.json
# Or with limit: --limit 10
# Or dry run: --dry-run
```

### 4. Copy Images Back (this machine)
```bash
powershell.exe -NoProfile -ExecutionPolicy Bypass -File copy-images.ps1
```

### 5. Post-Process (this machine)
```bash
python post-process-images.py --input Q:/ai/works/langbooks/illustration-pipeline/raw-output --book controlled-dreaming
# Requires: pip install Pillow
# Converts PNG→WebP (93MB→6MB), copies to book/interactive/images/
```

### 6. Rebuild HTML
```bash
cd Q:/ai/works/langbooks/controlled-dreaming/interactive
python build-sneak-peek.py
# Images appear automatically if images/ folder exists alongside .html
```

## Models

### Base Models (in ComfyUI/models/checkpoints/)
| Model | File | Size | Style |
|-------|------|------|-------|
| Pony Diffusion V6 XL | `ponyDiffusionV6XL.safetensors` | ~6.5 GB | Semi-realistic, good for clothing |
| Illustrious XL v0.1 | `illustrious-xl-v0.1.safetensors` | ~6.7 GB | Anime, broader training data |
| LTX-Video 2B | `ltx-video-2b-v0.9.1.safetensors` | ~5 GB | Video generation (img2vid) |

### LoRAs (in ComfyUI/models/loras/)
Working LoRAs (~10): crossdressing_femboy_xl (CRITICAL), leotard_swimsuit_xl, school_uniform_xl, cheerleader_xl, medical_restraint_xl, stewardess_xl, straitjacket_xl, shapewear_compression_xl, blindfold_gag_xl, gyn_chair_xl.

**Many CivitAI model IDs were fabricated/removed.** `batch-generate.py` gracefully skips missing LoRAs (checks file existence + size > 1000 bytes before including in workflow).

### Prompt Format (Pony XL)
- Quality tags: `score_9, score_8_up, score_7_up, masterpiece, best quality`
- Negative: `score_4, score_3, worst quality, bad anatomy, bad hands`
- Resolution: 832x1216 (portrait), CFG: 7, Steps: 30, Sampler: euler_ancestral

## Known Gotchas

### Python `global` SyntaxError
Python doesn't allow `global X` after `X` is already referenced in the function. Pattern:
```python
# BAD:
def main():
    parser.add_argument('--url', default=URL)  # references URL
    args = parser.parse_args()
    global URL  # SyntaxError!
    URL = args.url

# GOOD:
def _update_url(url):
    global URL
    URL = url

def main():
    parser.add_argument('--url', default=URL)
    args = parser.parse_args()
    if args.url != URL:
        _update_url(args.url)
```

### PowerShell Encoding
No em-dashes (—), smart quotes, or non-ASCII in `.ps1` files. Use plain dashes (-) and straight quotes. PowerShell parser errors on these characters.

### ComfyUI LoadImage
`LoadImage` node only loads from ComfyUI's `input/` folder. Must upload via `/upload/image` API first:
```python
# POST multipart/form-data to /upload/image
# Returns {"name": "filename.png"} — use this in workflow
```

### CivitAI Download
- API uses VERSION IDs, not MODEL IDs for downloads
- `Download-CivitAI` function resolves model ID → version ID via `/api/v1/models/{id}`
- NSFW models may need auth token in API call
- Many model IDs are removed/404 — script now fails loudly instead of downloading error pages

### LoRA Compatibility  
- SD 1.5 LoRAs (~36 MB) produce ERROR logs with Pony XL but don't crash — just ignored
- SDXL LoRAs (~144+ MB) work with Pony
- Illustrious LoRAs may or may not work with Pony (same SDXL base, different fine-tuning)

## Video Generation

Uses LTX-Video with ComfyUI's built-in LTX nodes. Workflow:
```
CheckpointLoaderSimple → LoadImage → LTXVPreprocess → CLIPTextEncode → 
LTXVConditioning → LTXVImgToVideo → LTXVScheduler → SamplerCustomAdvanced → 
VAEDecode → SaveAnimatedWEBP
```

Query available nodes: `python query-nodes.py` (on GPU machine, needs ComfyUI running)

## Image Integration

Images stored in `book/interactive/images/` folder alongside HTML:
```
controlled-dreaming/interactive/
├── controlled-dreaming.html    (works without images)
└── images/
    ├── ch03_s02.webp
    ├── ch03_s04.webp
    └── ...
```
HTML uses `<img loading="lazy" onerror="this.style.display='none'">` — graceful degradation.

## Time Estimates (RTX A5500 24GB)

| Task | Time |
|------|------|
| One image (832x1216, 30 steps) | ~11 sec |
| 10 images | ~2 min |
| Factory arc (70 images) | ~13 min |
| All controlled-dreaming (315 images) | ~1 hour |
| One 4-sec video clip (LTX-Video) | ~5 min |
| Post-process 70 PNG→WebP | ~10 sec |
