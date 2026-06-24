#!/usr/bin/env python3
"""
build-dialog-trainer.py — Bake dialog-data.json into dialog-trainer.html
producing a self-contained single HTML file.

Usage:
  python build-dialog-trainer.py
  python build-dialog-trainer.py --output dialog-trainer-standalone.html
"""
import sys, io, json, re, argparse
from pathlib import Path

if sys.platform == 'win32':
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

def main():
    parser = argparse.ArgumentParser(description='Bake JSON data into dialog trainer HTML')
    parser.add_argument('--html', default=None, help='Input HTML file')
    parser.add_argument('--json', default=None, help='Input JSON data file')
    parser.add_argument('--output', '-o', default=None, help='Output HTML file')
    args = parser.parse_args()

    script_dir = Path(__file__).parent
    html_path = Path(args.html) if args.html else script_dir / 'dialog-trainer.html'
    json_path = Path(args.json) if args.json else script_dir / 'dialog-data.json'
    out_path = Path(args.output) if args.output else script_dir / 'dialog-trainer-standalone.html'

    if not html_path.exists():
        print(f"ERROR: {html_path} not found")
        return 1
    if not json_path.exists():
        print(f"ERROR: {json_path} not found")
        return 1

    html = html_path.read_text(encoding='utf-8')
    data = json_path.read_text(encoding='utf-8')

    # Validate JSON
    try:
        parsed = json.loads(data)
        # Re-serialize compactly but readable
        compact = json.dumps(parsed, ensure_ascii=False, separators=(',', ':'))
    except json.JSONDecodeError as e:
        print(f"ERROR: Invalid JSON in {json_path}: {e}")
        return 1

    # Replace the fetch() boot block with embedded data
    # The boot function looks like:
    #   (async function boot() {
    #     let data = null;
    #     try { const resp = await fetch('dialog-data.json'); ...
    #     } catch ...
    #     if (!data) { ... error ... }
    #     const engine = new DialogEngine(data);
    #     ...
    #   })();
    boot_replacement = f"""(function boot() {{
  // Data baked in by build-dialog-trainer.py
  const data = {compact};

  const engine = new DialogEngine(data);
  const ui = new DialogUI(engine);
  ui.init();

  window.__engine = engine;
  window.__ui = ui;
}})();"""

    # Find and replace the boot block
    pattern = r'\(async function boot\(\)\s*\{.*?\}\)\(\);'
    match = re.search(pattern, html, re.DOTALL)
    if not match:
        print("ERROR: Could not find boot() block in HTML")
        return 1

    output = html[:match.start()] + boot_replacement + html[match.end():]

    out_path.write_text(output, encoding='utf-8')
    size_kb = out_path.stat().st_size / 1024
    scenarios = len(parsed.get('scenarios', []))
    phrases = sum(len(v) for v in parsed.get('phrases', {}).values())
    print(f"Built: {out_path.name}")
    print(f"  Scenarios: {scenarios}")
    print(f"  Phrases: {phrases}")
    print(f"  Size: {size_kb:.0f} KB")
    return 0

if __name__ == '__main__':
    sys.exit(main() or 0)
