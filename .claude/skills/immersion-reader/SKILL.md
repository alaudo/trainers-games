# immersion-reader

Build an interactive HTML reader for a language-immersion or detective-textbook book.

## When to use

Trigger when the user asks to:
- build, generate, or create an interactive reader for any book
- create a "sneak peek" or "sneak peak" for a book
- export a book to standalone HTML

Supported book types: `language-immersion` and `detective-textbook` (from `plot/book.yaml`).

## Steps

1. Confirm the book folder. It must contain `plot/book.yaml` and a chapters directory (`diary/chapters/` for language-immersion, `chapters/` for detective-textbook).
2. Ensure the `interactive/` subdirectory exists inside the book folder. Create it if needed.
3. Verify that `build-reader.py` exists at `<book-folder>/interactive/build-reader.py`. If it does not:
   - For `language-immersion`: copy from another immersion book's `interactive/` directory (e.g. `salamanca-diario/interactive/build-reader.py`).
   - For `detective-textbook`: create a new build script following the spec in the `detective-textbook` skill's Phase 4.
4. **Important:** The output filename must follow the `<bookname>.html` convention, where `<bookname>` is the book folder's name (the slug). Verify that the `OUTPUT` line in `build-reader.py` uses the book slug, not a hardcoded `reader.html`. If it uses `reader.html`, update the OUTPUT line to:
   ```python
   _BOOK_SLUG = os.path.basename(os.path.abspath(BOOK_DIR))
   OUTPUT = os.path.join(DIR, f'{_BOOK_SLUG}.html')
   ```
5. Run the build script:
   ```bash
   cd <book-folder>/interactive && python build-reader.py
   ```
6. Report the output file path and size.

## Rendering: Math, Diagrams, Code

For `detective-textbook` books (or any book with LaTeX/Mermaid/code), the HTML reader uses client-side JS libraries embedded in the HTML file:

| Content | Library | Notes |
|---------|---------|-------|
| LaTeX math (`$...$`, `$$...$$`) | **KaTeX** (katex.min.css + katex.min.js + auto-render.min.js) | ~300KB. Renders client-side on page load. Excellent mobile support (iOS Safari, Chrome Android). |
| Mermaid diagrams | **Mermaid.js** (mermaid.min.js) | ~1.5MB. Renders `<pre class="mermaid">` blocks on load. |
| Code blocks | **highlight.js** (highlight.min.js + language packs) | ~50KB. Syntax highlighting on load. |

All libraries are embedded inline in the HTML (no CDN dependency). The build script downloads and caches them in `interactive/.cache/` on first run.

For `language-immersion` books, these libraries are not needed (no math/code content).

## Output

A single self-contained HTML file (`<bookname>.html`) in the `interactive/` directory with all CSS, JS, and book data embedded. No external dependencies. Works offline.

## Naming convention

The output file is always named `<bookname>.html` where `<bookname>` matches the book's folder name / slug. Examples:
- `salamanca-diario/interactive/salamanca-diario.html`
- `pop-idol/interactive/pop-idol.html`
- `the-eigenvalue-murders/interactive/the-eigenvalue-murders.html`
