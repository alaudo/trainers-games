---
name: backup-artifacts
description: "Backup all book artifacts (EPUBs, interactive HTML, images) to GPU machine organized by category."
---

# backup-artifacts — Sync Artifacts to GPU Machine

Backs up all publishable artifacts to the GPU machine (`\\tsclient\F`) organized by category.

## When to use

After building/rebuilding any book artifact (EPUB, HTML reader, images). Also triggered by `/backup-artifacts` or asking to "backup" or "sync artifacts."

## Target Structure

```
F:\GPU\artefacts\fiction\
├── self-reflection\          # fetish/bondage/erotic books
│   ├── epub\
│   │   ├── mutual-trust.ru.epub
│   │   ├── controlled-dreaming.epub
│   │   ├── andreas-diary.epub
│   │   ├── katyas-diary.ru.epub
│   │   ├── boy-or-girl.epub
│   │   ├── dare-to-love.epub
│   │   └── dared-to-love.epub
│   └── if\                   # interactive fiction
│       ├── mutual-trust.html
│       ├── mutual-trust-andrey.html
│       ├── mutual-trust-katya.html
│       ├── mutual-trust-full.html
│       ├── mutual-trust-challenge-game.html
│       ├── controlled-dreaming.html
│       ├── controlled-dreaming-images.zip   # zipped images/ folder
│       ├── andreas-diary.html
│       └── katyas-diary.html
├── language\                 # language-immersion books
│   ├── epub\
│   │   ├── aznakaevo.epub
│   │   ├── cahier-intime.epub
│   │   ├── dresden-tagebuch.epub
│   │   ├── friendship-zone.epub
│   │   ├── madrid-ml.epub
│   │   ├── pop-idol.epub
│   │   ├── salamanca-diario.epub
│   │   └── zone-d-amies.epub
│   └── if\
│       ├── aznakaevo.html
│       ├── cahier-intime.html
│       ├── friendship-zone.html
│       ├── madrid-ml.html
│       ├── pop-idol.html
│       ├── salamanca-diario.html
│       └── zone-d-amies.html
└── educational\              # detective-textbook / didactic books
    ├── epub\
    │   └── the-significance-of-evidence.epub
    ├── if\
    │   ├── the-significance-of-evidence.html
    │   ├── carrot-and-stick.html
    │   └── occams-razor.html
    └── trainers\
        └── german\
            ├── tekamolo-trainer\tekamolo-trainer.html
            ├── genus-trainer\genus-trainer.html
            ├── plural-trainer\plural-trainer.html
            ├── artikel-trainer\artikel-trainer.html
            └── wortschatz\wortschatz.html
        └── spanish\
            ├── dialog-trainer\dialog-trainer.html
            └── verbos-trainer\verbos-trainer.html
├── games\                    # interactive games
│   ├── untangle\
│   │   └── untangle.html
│   ├── challenge-game\
│   │   └── challenge-game.html
│   ├── harem\
│   │   └── harem-v4-final.html
│   ├── deathworld\
│   │   └── deathworld-game.html
│   ├── asylum\
│   │   └── asylum-game.html
│   └── mad-factory\
│       └── factory-game.html
```

## Procedure

1. Create a PowerShell script that:
   - Maps `Z:` to `\\tsclient\F` via `New-PSDrive`
   - Creates target directory structure
   - For each artifact, compares modification time — only copies if source is newer
   - For `images/` directories, creates a zip archive instead of copying individual files
   - Reports what was copied/skipped

2. Run the script via: `powershell.exe -NoProfile -ExecutionPolicy Bypass -File <script>`

## Book Categories

### self-reflection (fetish/bondage/erotic)
- mutual-trust
- controlled-dreaming  
- andreas-diary
- katyas-diary
- boy-or-girl
- dare-to-love
- dared-to-love

### language (language-immersion)
- aznakaevo
- cahier-intime
- dresden-tagebuch
- friendship-zone
- madrid-ml
- pop-idol
- salamanca-diario
- zone-d-amies

### educational (detective-textbook/didactic)
- the-significance-of-evidence
- carrot-and-stick
- occams-razor

### games (interactive games)
- untangle
- challenge-game (lives in mutual-trust/interactive/ but is a standalone game)
- harem (controlled-dreaming/games/harem/)
- deathworld (controlled-dreaming/games/death-world/)
- asylum (controlled-dreaming/games/asylum/)
- mad-factory (controlled-dreaming/games/mad-factory/)

### trainers (language learning tools)
German (under `german-trainers/`, one folder per trainer):
- tekamolo-trainer
- genus-trainer
- plural-trainer
- artikel-trainer
- wortschatz

Spanish (under `spanish-trainers/`, one folder per trainer):
- dialog-trainer
- verbos-trainer

## Key Implementation Notes

- Use `sync-to-gpu.ps1` pattern: script file with `New-PSDrive`, run via `powershell.exe -File`
- Compare `LastWriteTime` — skip if destination is same or newer
- For image folders: `Compress-Archive` to create zip, compare zip timestamp vs newest image
- No non-ASCII characters in the .ps1 file (PowerShell encoding issue)
- The script lives at `Q:\ai\works\langbooks\illustration-pipeline\backup-artifacts.ps1`
