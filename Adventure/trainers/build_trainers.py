#!/usr/bin/env python3
"""Build the standalone Adventure trainers.

engine (src/common.js + src/<kind>.js + src/common.css) + deck JSON  ->  <kind>-trainer.html

Usage:
    python build_trainers.py                       # builds both trainers from sample-decks/
    python build_trainers.py --vocab my.deck.json --grammar my.deck.json --out some/folder

The deck is embedded in the page, so the output opens by double-click (no server). A deck can also be
loaded at run time from a file or by drag-and-drop.
"""
import argparse
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"

TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<!-- PageManager.js -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<link rel="icon" href="data:,">
<style>
__CSS__
</style>
</head>
<body>
<div id="app"><noscript>This trainer needs JavaScript.</noscript></div>
<script>
__COMMON__
</script>
<script>
const EMBEDDED_DECK = __DECK__;
</script>
<script>
__APP__
</script>
</body>
</html>
"""

VOCAB_STATUS = {"open", "learning", "known"}
GRAMMAR_STATUS = {"gap", "shaky", "tentative", "solid"}


def bingdat_safe(js: str) -> str:
    """Hex-escape structural tags inside inline scripts (see CLAUDE.md, 'Publishing to Bingdat Servers')."""
    return re.sub(r"<(/?(?:head|body|html|script))", r"\\x3c\1", js, flags=re.IGNORECASE)


def fail(msg: str) -> None:
    print("DECK ERROR:", msg, file=sys.stderr)
    sys.exit(1)


def validate_vocab(deck: dict) -> None:
    ids = set()
    games = deck.get("games", {})
    for it in deck["items"]:
        i = it.get("id")
        if not i or i in ids:
            fail(f"duplicate or missing id: {i}")
        ids.add(i)
        for k in ("lemma", "pos", "gloss", "gap", "status"):
            if k not in it:
                fail(f"{i}: missing {k}")
        if it["gap"] not in ("productive", "receptive"):
            fail(f"{i}: bad gap {it['gap']}")
        if it["status"] not in VOCAB_STATUS:
            fail(f"{i}: bad status {it['status']}")
        for lang in deck.get("glosses", ["en"]):
            if lang not in it["gloss"]:
                fail(f"{i}: missing gloss {lang}")
        g = it.get("first_seen", {}).get("game")
        if g and g not in games:
            fail(f"{i}: unknown game {g}")
        for ex in it.get("exercises", []):
            if "___" not in ex.get("text", ""):
                fail(f"{i}: exercise without ___: {ex}")
            if ex["type"] == "cloze-dropdown":
                if ex["answer"] not in ex["options"] or len(ex["options"]) < 3 or len(set(ex["options"])) != len(ex["options"]):
                    fail(f"{i}: bad options {ex}")
            elif ex["type"] == "cloze-type":
                if not ex.get("accepted"):
                    fail(f"{i}: cloze-type without accepted")
            else:
                fail(f"{i}: unknown exercise type {ex['type']}")


def validate_grammar(deck: dict) -> None:
    ids = set()
    for it in deck["items"]:
        i = it.get("id")
        if not i or i in ids:
            fail(f"duplicate or missing id: {i}")
        ids.add(i)
        if it["status"] not in GRAMMAR_STATUS:
            fail(f"{i}: bad status {it['status']}")
        for k in ("element", "level", "est_level", "recent", "card", "exercises"):
            if k not in it:
                fail(f"{i}: missing {k}")
        for lang in ("es", "en"):
            if lang not in it["card"]["rule"]:
                fail(f"{i}: rule missing {lang}")
        for ex in it["exercises"]:
            t = ex["type"]
            if "note" in ex and not ("es" in ex["note"] and "en" in ex["note"]):
                fail(f"{i}: note needs es+en: {ex}")
            if t == "fix":
                if not ex.get("prompt") or not ex.get("accepted"):
                    fail(f"{i}: bad fix {ex}")
                if ex["prompt"] in ex["accepted"]:
                    fail(f"{i}: fix prompt equals an accepted answer: {ex['prompt']}")
            elif t == "transform":
                if not ex.get("prompt") or not ex.get("accepted"):
                    fail(f"{i}: bad transform {ex}")
            elif t == "gap-dropdown":
                if "___" not in ex["text"] or ex["answer"] not in ex["options"] or len(set(ex["options"])) != len(ex["options"]):
                    fail(f"{i}: bad gap-dropdown {ex}")
            elif t == "gap-type":
                if "___" not in ex["text"] or not ex.get("accepted"):
                    fail(f"{i}: bad gap-type {ex}")
            else:
                fail(f"{i}: unknown exercise type {t}")


def build(kind: str, deck_path: pathlib.Path, out_dir: pathlib.Path) -> pathlib.Path:
    deck = json.loads(deck_path.read_text(encoding="utf-8"))
    prefix = "adventure-vocab-deck" if kind == "vocab" else "adventure-grammar-deck"
    if not str(deck.get("schema", "")).startswith(prefix):
        fail(f"{deck_path.name}: schema must start with {prefix}")
    (validate_vocab if kind == "vocab" else validate_grammar)(deck)
    css = (SRC / "common.css").read_text(encoding="utf-8")
    common = (SRC / "common.js").read_text(encoding="utf-8")
    app = (SRC / f"{kind}.js").read_text(encoding="utf-8")
    deck_js = json.dumps(deck, ensure_ascii=False, indent=None)
    title = "Adventure — vocabulary trainer" if kind == "vocab" else "Adventure — grammar trainer"
    html = (TEMPLATE
            .replace("__TITLE__", title)
            .replace("__CSS__", css)
            .replace("__COMMON__", bingdat_safe(common))
            .replace("__DECK__", bingdat_safe(deck_js))
            .replace("__APP__", bingdat_safe(app)))
    out = out_dir / f"{kind}-trainer.html"
    out.write_text(html, encoding="utf-8", newline="\n")
    print(f"built {out}  ({len(deck['items'])} items, {out.stat().st_size // 1024} KB)")
    return out


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--vocab", default=str(ROOT / "sample-decks" / "vocab.sample.deck.json"))
    ap.add_argument("--grammar", default=str(ROOT / "sample-decks" / "grammar.sample.deck.json"))
    ap.add_argument("--out", default=str(ROOT))
    ap.add_argument("--only", choices=["vocab", "grammar"])
    a = ap.parse_args()
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    if a.only in (None, "vocab"):
        build("vocab", pathlib.Path(a.vocab), out)
    if a.only in (None, "grammar"):
        build("grammar", pathlib.Path(a.grammar), out)


if __name__ == "__main__":
    main()
