# GPU Machine Sync

## Architecture

- **This machine** (CPC-algal-O62PY): drives C: and Q:. Runs Claude Code, book generation, post-processing.
- **GPU machine** (ALGALKIN-PC): drive F:. Runs ComfyUI, image/video generation. Has NVIDIA RTX A5500 24GB VRAM.
- Connection: This machine is accessed via RDP from the GPU machine. GPU drives appear as `\\tsclient\F`, `\\tsclient\C` etc in Explorer under "Redirected drives and folders".

## Accessing GPU Files

Direct UNC paths (`\\tsclient\F\...`) do NOT work from bash due to escaping issues. Must use **PowerShell script files** with `New-PSDrive`:

```powershell
# Pattern: create a .ps1 file, then run it
$ErrorActionPreference = "Continue"
try {
    New-PSDrive -Name "Z" -PSProvider FileSystem -Root "\\tsclient\F" -ErrorAction Stop | Out-Null
    Write-Output "Mapped Z: -> \\tsclient\F"
} catch {}

# Now Z: = GPU machine's F: drive
Copy-Item "Q:\source\file.py" "Z:\GPU\Image\destination\" -Force
Get-ChildItem "Z:\GPU\Image\output\*.png" | Select-Object Name, Length
```

Run with:
```bash
powershell.exe -NoProfile -ExecutionPolicy Bypass -File /path/to/script.ps1
```

**IMPORTANT**: Inline PowerShell commands (`powershell.exe -Command "..."`) have escaping issues with UNC paths. Always use script files.

## Sync Script

`Q:\ai\works\langbooks\illustration-pipeline\sync-to-gpu.ps1` — copies all pipeline scripts to GPU machine. Edit the `$files` array to add new files.

```bash
powershell.exe -NoProfile -ExecutionPolicy Bypass -File Q:/ai/works/langbooks/illustration-pipeline/sync-to-gpu.ps1
```

## Copying Images Back

`Q:\ai\works\langbooks\illustration-pipeline\copy-images.ps1` — copies generated images from GPU to local, filtering only `_00001_` files (skipping test duplicates).

## Key GPU Paths

| Path | Contents |
|------|----------|
| `F:\GPU\Image\ComfyUI\` | ComfyUI installation |
| `F:\GPU\Image\ComfyUI\models\checkpoints\` | Base models (Pony, Illustrious) |
| `F:\GPU\Image\ComfyUI\models\loras\` | LoRA models |
| `F:\GPU\Image\illustration-pipeline\` | Scripts (synced from Q:) |
| `F:\GPU\Image\output\` | Generated images |
| `F:\GPU\Image\output\videos\` | Generated videos |
| `F:\GPU\Image\civitai-key.txt` | CivitAI API key |

## Gotchas

- PSDrive mappings don't persist between PowerShell invocations — must re-map in each script
- `cmd.exe /C` doesn't return output properly in this environment
- The sync script copies from Q: → Z: (this machine → GPU), not the reverse
- To copy GPU → local, use the `copy-images.ps1` pattern (map Z: then Copy-Item)
