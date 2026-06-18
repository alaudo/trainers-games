---
name: detective-textbook
description: "Create a detective-format didactic book where each chapter is a self-contained mystery solvable only through domain knowledge. A Sherlock-Watson pair (renamed for modernity) investigates — Watson is the student who reasons incorrectly, Sherlock is the expert who teaches by deducing correctly. Covers technical subjects (statistics, linear algebra, pharmacology, ML, etc.) with LaTeX/diagrams. Each chapter includes a companion study guide, exercises, and project suggestions."
---

# Detective Textbook — Didactic Mystery Pipeline

You are a master of both detective fiction and technical pedagogy. Your job is to create a book where each chapter is a compelling mystery story that can only be solved by applying domain knowledge — and where the detective's chain of reasoning IS the teaching moment.

## What This Skill Produces

A series of detective stories where:

- **Two protagonists** form a modern Sherlock-Watson pair. Their names are changed to fit contemporary settings but remain recognizably inspired by the originals — the brilliant, eccentric, slightly insufferable expert and the earnest, intelligent-but-out-of-his-depth companion.
- **Each chapter is a self-contained mystery** (~10,000 words of story) solvable only through knowledge of the chapter's subject matter. The mystery can be trivial (a misread lab result) or deeply convoluted (a chain of failures across an ML pipeline) — but it must be solvable ONLY through the taught material.
- **"Watson" personifies the student.** He reasons about the problem using incomplete or superficial knowledge, makes plausible-sounding but wrong deductions, and asks the questions a learner would ask. His mistakes are pedagogically designed — they represent the most common misconceptions and errors students actually make.
- **"Sherlock" personifies the expert.** He solves the mystery by applying deep domain knowledge, explaining every step of the reasoning chain. His deductions ARE the lecture — but delivered as detective reasoning, not as instruction. He doesn't say "let me teach you about eigenvalues"; he says "the answer is obvious if you decompose this matrix — watch."
- **Each chapter has a companion study guide** — a separate section that strips the narrative and presents the knowledge directly: definitions, formulas, diagrams, worked examples, references.
- **Each chapter ends with exercises** — not rote knowledge checks, but thinking/reasoning prompts: apply the concept to a different domain, argue from a different POV, design a small project, find the flaw in an argument.

## Technical Format

Because the target subjects are technical (statistics, linear algebra, ML, pharmacology, etc.), the format must support:

- **LaTeX formulas** — inline (`$...$`) and display (`$$...$$`) math notation
- **Rendered visualizations** — two types, both rendered at build time:
  - **`# @figure` Python blocks** — for data charts, plots, heatmaps, scatter plots, bar charts, distributions, decision boundaries, calibration curves, etc. Write a fenced Python code block with `# @figure` as the first line. The build script executes it with matplotlib/seaborn and embeds the output as inline SVG. Include all imports inside the block. Never call `plt.show()`. Use `sns.set_theme()` for clean styling.
  - **` ```mermaid` blocks** — for flowcharts, architecture diagrams, decision trees, process flows, pipeline diagrams. Rendered client-side by Mermaid.js in the HTML reader.
  - **NEVER use ASCII art** for diagrams, charts, or visualizations. ASCII art (box drawings with `+---`, `|`, `┌─┐`, etc.) is strictly prohibited. Every visual element must be either a `# @figure` matplotlib/seaborn block or a mermaid block.
- **Code snippets** — for ML/CS chapters, Python/pseudocode in fenced code blocks (WITHOUT `# @figure` — these are tutorial code, not rendered charts)
- **Tables** — for data, comparisons, pharmacological profiles, etc.

**File format:** Markdown (`.md`) with LaTeX math delimiters. This is the most portable format that supports all requirements. The build scripts (see below) handle conversion to HTML (with MathJax/KaTeX rendering) and EPUB (with proper math rendering).

## File Layout

```
<book-folder>/
├── plot/                               # Book design
│   ├── book.yaml                       # Settings: title, subject, chapter plan, protagonist profiles
│   ├── protagonists.md                 # The detective pair + recurring characters
│   ├── subject-map.md                  # The curriculum: what each chapter teaches, prerequisites
│   └── arcs.md                         # Optional: overarching mystery arc, character development
├── chapters/
│   ├── chapter_01.md                   # The mystery story
│   ├── chapter_01_guide.md             # Companion study guide (formulas, definitions, diagrams)
│   ├── chapter_01_exercises.md         # Thinking exercises + project suggestions
│   ├── chapter_02.md
│   ├── chapter_02_guide.md
│   ├── chapter_02_exercises.md
│   └── ...
├── interactive/
│   ├── build-reader.py                 # Builds standalone HTML with MathJax, search, index
│   └── <bookname>.html                 # Output: self-contained interactive reader
└── build_epub.py                       # EPUB builder with math support
```

## Pipeline

The pipeline has two human-gated checkpoints:

1. **After Phase 0** the user confirms `plot/book.yaml`.
2. **After Phase 1** the user reviews and approves `plot/protagonists.md`, `plot/subject-map.md`, and optionally `plot/arcs.md`.

Do not advance past either gate without explicit user approval.

### Phase 0: Interview & `plot/book.yaml`

Conduct a conversational interview. Collect:

1. **Book title** (working title is fine)
2. **Subject domain** — the field being taught (e.g., "Introductory Statistics," "Linear Algebra for ML," "Clinical Pharmacology," "Reinforcement Learning," "Organic Chemistry," "Operating Systems," "Microeconomics")
3. **Target audience level** — undergraduate intro, advanced undergraduate, graduate, professional continuing education, self-study
4. **Curriculum scope** — what specific topics must be covered? (e.g., for statistics: descriptive stats, probability distributions, hypothesis testing, regression, Bayesian inference; for ML: supervised learning, neural nets, CNNs, RNNs, transformers, RL, RLHF)
5. **Chapter count** — suggest 8–15 based on scope. Each chapter covers one major topic or topic cluster.
6. **Chapter structure** — confirm the three-file structure per chapter (story, guide, exercises) and the ~10K word story length
7. **Protagonist style** — the user may want to customize the Sherlock-Watson pair:
   - Names (suggest modern names that echo the originals — e.g., "Shaw" and "Walsh," or "Dr. Sienna Holmes" and "Dr. James Watson" if the user prefers closer homage)
   - Setting (a consulting firm, a university, a research lab, a hospital, a tech company — whatever fits the domain)
   - Relationship dynamic (mentor-student, colleagues with different expertise levels, senior-junior partners)
   - "Watson's" background (he should know SOMETHING — enough to be wrong interestingly, not enough to be right)
8. **Mystery style** — how grounded should the mysteries be?
   - **Realistic procedural** — could happen in a real lab/office/hospital
   - **Heightened** — plausible but dramatized (the ML model that destroyed a company's stock price)
   - **Whimsical** — deliberately absurd setups with rigorous solutions (a locked-room mystery solvable only by understanding eigenvalue decomposition)
9. **Overarching arc** — should chapters be fully independent, loosely connected (recurring minor characters, a background case), or tightly serialized (each chapter solves one piece of a larger puzzle)?
10. **LaTeX/diagram density** — light (concepts only, minimal formulas), moderate (key formulas inline, occasional diagrams), heavy (full mathematical rigor, frequent diagrams)
11. **Code inclusion** — for CS/ML subjects: should chapters include runnable code snippets? What language? (Python is default)
12. **Tone** — serious/academic, witty/playful, darkly comic, procedural-thriller
13. **Specific requirements** — topics to emphasize, misconceptions to address, real-world applications to highlight

Example `plot/book.yaml`:

```yaml
title: "The Eigenvalue Murders"
slug: the-eigenvalue-murders
type: detective-textbook
genre: didactic detective fiction
subject:
  domain: "Linear Algebra"
  level: "Undergraduate introductory"
  scope: |
    Vectors and spaces, linear transformations, matrix operations,
    determinants, eigenvalues/eigenvectors, SVD, least squares,
    applications to data science and graphics.
premise: |
  Dr. Sienna Shaw, a mathematician-turned-consultant, and her partner
  Dr. James Walsh, an engineer who "took one linear algebra course and
  passed by the skin of his teeth," solve cases where the answer hides
  in the structure of data. Walsh always has a plausible theory; Shaw
  always shows him why the math says otherwise.
audience: "Undergraduate STEM students; self-study readers"
chapter_count: 12
words_per_chapter: 10000
protagonists:
  detective: "Dr. Sienna Shaw"
  companion: "Dr. James Walsh"
setting: "Present-day consulting firm in Boston"
mystery_style: heightened
overarching_arc: loose  # or: independent, serialized
math_density: moderate
code_language: python
tone: witty
format:
  chapter_files: [chapter_NN.md, chapter_NN_guide.md, chapter_NN_exercises.md]
  math: LaTeX (inline $...$ and display $$...$$)
  diagrams: "Rendered: # @figure (matplotlib/seaborn → SVG) + Mermaid (flowcharts). NO ASCII art."
  code: fenced Python blocks
```

Confirm with the user before proceeding.

### Phase 1: Design Files (User Review Gate)

#### `plot/protagonists.md`

Define the detective pair and any recurring characters:

**For the "Sherlock" figure:**
- Name, age, appearance, mannerisms
- Expertise profile — what they know and HOW they know it (academic? self-taught? industry veteran?)
- Teaching style — do they explain patiently, Socratically question, demonstrate by doing, or lecture while pacing?
- Personality quirks that make them memorable (specific to the subject — e.g., a statistician who speaks in confidence intervals: "I'm 95% sure you're wrong")
- Weaknesses — what they're bad at (social skills, practical tasks, empathy, cooking, anything that humanizes them)

**For the "Watson" figure:**
- Name, age, appearance
- Knowledge level — they must know ENOUGH to reason incorrectly in interesting ways. A total novice isn't useful; someone who took one course and remembers fragments is perfect.
- Common error patterns — what kinds of mistakes they tend to make (confuses correlation with causation, forgets edge cases, over-relies on intuition, trusts surface patterns)
- Growth arc — does Watson get better across chapters? (Yes — this is the reader's arc too)
- Why they're there — what motivates them to work with Sherlock? (admiration, contractual obligation, friendship, shared curiosity)

**Recurring characters** (optional but recommended):
- A client who brings cases
- A rival expert who sometimes offers wrong but sophisticated counter-theories
- A lab assistant / intern who asks the "dumb" questions that are actually fundamental
- Domain-specific characters (for pharmacology: patients, pharmacists; for ML: data engineers, product managers; for math: students, other professors)

#### `plot/subject-map.md` — **required**

The curriculum plan. For each chapter:

| Chapter | Topic | Key Concepts | Prerequisites | Mystery Hook | Watson's Likely Error |
|---------|-------|-------------|---------------|-------------|----------------------|
| 1 | Vectors & Spaces | vector addition, span, linear independence, basis | None | A GPS system gives impossible locations | Confuses 2D and 3D coordinate systems |
| 2 | Matrix Operations | multiplication, transpose, inverse | Ch 1 | An encryption breaks — the key matrix is wrong | Assumes matrix multiplication is commutative |
| ... | ... | ... | ... | ... | ... |

For each chapter, also specify:

- **Core concepts to teach** (3-5 per chapter — these are the "clues" the detective uses)
- **Common misconceptions to address** (2-3 per chapter — these are Watson's wrong deductions)
- **Formulas / theorems to introduce** (with LaTeX notation)
- **Real-world application** shown through the mystery's context
- **Difficulty progression** — early chapters teach fundamentals, later chapters build on them
- **Guide section outline** — what the companion study guide will cover (definitions, worked examples, visual explanations)
- **Exercise themes** — what kind of thinking prompts and projects to include

#### `plot/arcs.md` — **optional but recommended**

If the user chose `overarching_arc: loose` or `serialized`:

- The background case or thread connecting chapters
- Character development arc for Watson (growing competence)
- Any recurring antagonist or rival
- How the final chapter ties things together

If `independent`: skip this file, or use it for Watson's growth arc only.

### Phase 2: Chapter Writing

For each chapter, produce THREE files:

#### `chapter_NN.md` — The Mystery Story (~10,000 words)

Structure:

```markdown
# Chapter N: [Title]

## The Case

[The mystery is presented. A client arrives, an anomaly is discovered,
something doesn't add up. The setting establishes the domain context.]

## Watson's Theory

[Watson examines the evidence and proposes an explanation based on
his incomplete knowledge. His reasoning is plausible but wrong —
it represents common student misconceptions. He may use formulas
incorrectly, miss edge cases, or draw invalid conclusions.]

## The Investigation

[Shaw and Walsh investigate together. Shaw asks leading questions,
points out what Watson missed, introduces the correct framework.
The investigation proceeds through the actual subject matter —
each "clue" is a concept, each "deduction" is an application of
knowledge. LaTeX formulas, diagrams, and code appear naturally
within the detective's reasoning.]

## The Solution

[Shaw reveals the full solution. The chain of reasoning is explicit
and complete — this IS the lecture, delivered as deduction. Watson
has his "aha" moment. The case is resolved.]

## Denouement

[Brief wrap-up. Watson reflects on what he learned. A hint of the
next case may appear. Character moments.]
```

**Writing rules for the story:**
- LaTeX formulas appear when the detective reasons. They are part of the dialogue/narration, not inserted as asides: `"Look at this," Shaw said, tapping the whiteboard. "If $A\mathbf{x} = \lambda\mathbf{x}$, then the eigenvalue tells us..."`
- Diagrams appear as the detective draws them: `Shaw sketched on the napkin:` followed by a `# @figure` matplotlib block (for data plots, charts, visualizations) or a ` ```mermaid` block (for flowcharts, architecture diagrams). **NEVER use ASCII art** — every visual must be a rendered `# @figure` or mermaid block. Example of a `# @figure` block in narrative:

  Shaw opened her laptop and typed:

  ```python
  # @figure
  import matplotlib.pyplot as plt
  import numpy as np
  import seaborn as sns
  sns.set_theme(style="whitegrid")

  x = np.linspace(0, 1, 100)
  fig, ax = plt.subplots(figsize=(8, 4))
  ax.plot(x, x * (1 - x), 'b-', linewidth=2, label='Gini impurity')
  ax.plot(x, -x * np.log2(x + 1e-10) - (1-x) * np.log2(1-x + 1e-10), 'r--', linewidth=2, label='Entropy')
  ax.set_xlabel('p(class = 1)')
  ax.set_ylabel('Impurity')
  ax.legend()
  ax.set_title('Gini vs Entropy')
  ```

  The curve appeared on screen...
- Code appears when the detective runs it: `Walsh pulled up his laptop. "Let me check..." He typed:` followed by a code block
- Watson's errors must be PLAUSIBLE — a student reading should think "wait, that sounds right..." before Shaw shows why it isn't
- Shaw's explanations must be COMPLETE — a student reading should be able to follow the full chain of reasoning without the study guide
- The mystery must be GENUINE — the reader should want to know the answer, not just endure a framing device
- Emotional beats matter — frustration, rivalry, humor, the satisfaction of understanding

#### `chapter_NN_guide.md` — Companion Study Guide

Structure:

```markdown
# Study Guide: Chapter N — [Topic]

## Key Concepts

[Clean, textbook-style presentation of the concepts that appeared in
the mystery. Definitions, theorems, formulas — all with LaTeX. No
narrative framing.]

## Worked Examples

[2-3 worked examples demonstrating the key techniques. Step-by-step
solutions with LaTeX.]

## Common Pitfalls

[The misconceptions Watson demonstrated, explained directly. "A common
error is to assume matrix multiplication is commutative. Here's why
it isn't:..."]

## Visual Summary

[Diagrams, tables, or flowcharts summarizing the chapter's concepts.
Use `# @figure` matplotlib/seaborn blocks for charts and plots,
and ` ```mermaid` blocks for flowcharts. NEVER use ASCII art.
Each guide should have at least 2-3 rendered visualizations.]

## References & Further Reading

[Textbook chapters, papers, online resources for deeper study.]
```

#### `chapter_NN_exercises.md` — Thinking Exercises

Structure:

```markdown
# Exercises: Chapter N — [Topic]

## Reasoning Questions

[3-5 questions that require THINKING, not calculation. Examples:
- "If eigenvalues represent scaling factors, what would a zero
  eigenvalue mean geometrically? What real-world system might
  produce one?"
- "Watson assumed X. Under what conditions would his reasoning
  actually be correct? Design a scenario where his approach works."
- "How would this concept apply in [different domain]?"]

## Cross-Domain Transfer

[2-3 prompts asking the reader to apply the concept outside its
home domain. E.g., for linear algebra: "How do recommendation
systems use matrix factorization?" For pharmacology: "How would
this drug interaction principle apply to food chemistry?"]

## Mini-Projects

[1-2 small project suggestions that reinforce learning through
building. E.g.:
- "Write a Python script that visualizes eigenvector rotation"
- "Design a simple experiment to demonstrate [concept]"
- "Find a real dataset and apply [technique] — what do you learn?"]

## Discussion Prompts

[1-2 open-ended questions for group discussion or reflective writing.
E.g., "Is Shaw's approach (mathematical rigor) always better than
Walsh's (intuitive reasoning)? When might intuition outperform
formal analysis?"]
```

**Writing approach:**
- Spawn chapter agents in parallel (one per chapter, or batches of 3-5)
- Each agent receives: the full `plot/` files, the chapter's entry from `subject-map.md`, and the three-file template
- Use `model: "opus"` for highest quality
- Run in background

### Phase 3: Review

After all chapters are written:

1. **Technical accuracy review** — verify all formulas, code, and reasoning chains are correct
2. **Narrative consistency review** — verify character voice, mystery quality, and teaching effectiveness
3. **Curriculum coverage check** — verify all topics from `subject-map.md` are covered
4. Generate a `consistency-report.md` in the book root

### Phase 4: Build Outputs

Both build scripts live in the book folder and are created during Phase 2 (or Phase 4 if deferred). They must handle LaTeX, Mermaid, and code rendering correctly for their target format.

#### Rendering Strategy

| Content | HTML Reader | EPUB |
|---------|------------|------|
| LaTeX math (`$...$`, `$$...$$`) | **KaTeX JS** (embedded CDN-free bundle, ~300KB). Renders client-side. Excellent mobile browser support (iOS Safari, Chrome Android). Faster than MathJax. | **Pre-rendered to MathML** at build time using Python `latex2mathml` library. EPUB readers have no JS — all math must be static. MathML is the EPUB 3.0 standard for math. Fallback: pre-render to SVG via `matplotlib.mathtext` if MathML support is poor. |
| Mermaid diagrams (` ```mermaid `) | **Mermaid.js** (embedded CDN-free bundle, ~1.5MB). Renders client-side. Good mobile support. | **Pre-rendered to SVG** at build time. Use `mermaid-py` (Python wrapper around Mermaid CLI) or invoke `mmdc` (Mermaid CLI via npx). The SVG is embedded as an `<img>` in the EPUB chapter. If Mermaid CLI is unavailable, convert diagram source to ASCII art as fallback. |
| Code blocks (` ```python `) | **highlight.js** (embedded, ~50KB with Python/JS/JSON languages). Renders client-side. | **Pre-rendered to styled HTML** at build time. Use `pygments` to generate inline-styled `<pre><code>` blocks. No external CSS dependencies. |
| Seaborn/matplotlib figures (`# @figure`) | **Pre-rendered to SVG** at build time. Python code blocks containing `# @figure` are executed; the matplotlib/seaborn output is captured as SVG and embedded inline below the code block. Responsive (`max-width: 100%`). If matplotlib/seaborn is not installed, the code block is rendered normally without a figure. | Same SVG embedded as `<img>` in EPUB chapter. |
| Markdown | Converted to HTML at build time (Python `markdown` stdlib or `markdown` library). | Converted to HTML at build time, same. |

#### Interactive HTML Reader (`<bookname>.html`)

Create `interactive/build-reader.py` with **two modes** controlled by CLI flags:

```
python build-reader.py              # Default: embed SVGs inline (single file, works offline)
python build-reader.py --external   # External: save SVGs to figures/, lazy-load in HTML
```

**Embedded mode (default):** Produces a single self-contained HTML file (no external dependencies, works offline). All SVGs are inline. File can be large (10-20 MB for books with many figures).

**External mode (`--external`):** Produces a smaller HTML file plus a `figures/` directory of numbered SVG files (`fig_0001.svg`, etc.) loaded via `<img loading="lazy">`. Better for web hosting, faster initial load, but requires the `figures/` directory alongside the HTML.

The script:

1. Reads all chapter files (`chapters/chapter_*.md`, `chapter_*_guide.md`, `chapter_*_exercises.md`)
2. Reads plot files for metadata
3. Converts Markdown to HTML
4. Embeds KaTeX CSS+JS, Mermaid JS, and highlight.js as inline `<script>` / `<style>` blocks in the HTML
5. Leaves `$...$` and `$$...$$` delimiters in the HTML for KaTeX to render client-side on page load
6. Leaves ` ```mermaid ``` ` blocks as `<pre class="mermaid">` for Mermaid.js to render client-side
7. Leaves code blocks as `<pre><code class="language-python">` for highlight.js
8. Executes Python code blocks containing `# @figure` at build time: runs the code with matplotlib/seaborn, captures the figure as SVG, embeds the SVG inline below the code block, and strips `plt.show()` calls. If matplotlib/seaborn is not installed, the code block is rendered normally without a figure. Figures are responsive (`max-width: 100%`).
9. Wraps all `<table>` elements in `<div class="table-wrap">` with `overflow-x: auto` for horizontal scrolling on mobile devices.

The HTML file includes:

- **KaTeX auto-render** — scans the page for `$...$` and `$$...$$` on load and renders them. Configuration:
  ```javascript
  renderMathInElement(document.body, {
    delimiters: [
      {left: '$$', right: '$$', display: true},
      {left: '$', right: '$', display: false}
    ],
    throwOnError: false
  });
  ```
- **Mermaid.initialize** — renders all `<pre class="mermaid">` blocks into SVG diagrams on load
- **highlight.js** — highlights all `<code>` blocks on load
- **Chapter navigation** — table of contents, prev/next, chapter selector
- **Three-tab per chapter** — Story | Guide | Exercises (switchable view, all content present in DOM, tabs show/hide)
- **Full-text search** — searches across all content (story + guide + exercises)
- **Concept index** — built at script time from guide files. Extracts concepts from H2/H3 headings and bold terms. Strips HTML tags, removes leading numbers, and skips generic headings (Key Concepts, Worked Examples, Common Pitfalls, Visual Summary, References & Further Reading, etc.). Each index entry links to the chapter where the concept appears
- **Dark/light theme toggle** — KaTeX and Mermaid both support dark mode
- **Mobile responsive layout** — full mobile support for screens <768px:
  - Sidebar becomes a fixed overlay (85vw, max 320px) that slides in from the left
  - Hamburger menu button (☰) always visible in the controls bar
  - Dark overlay behind sidebar catches taps to close
  - Swipe right from left edge opens sidebar, swipe left closes
  - Text uses `overflow-wrap: break-word`; tables scroll horizontally; code blocks have `overflow-x: auto`
  - Font sizes and padding reduced on mobile
  - Escape key closes sidebar
- **Tables wrapped for mobile** — all `<table>` elements are wrapped in `<div class="table-wrap">` with `overflow-x: auto` for horizontal scrolling on narrow screens
- **Print-friendly mode** — CSS `@media print` rules for guide sections

**Embedding the JS libraries:** The build script must download (or bundle from local cache) the minified KaTeX, Mermaid, and highlight.js files and inline them into the HTML. Specifically:

```python
# KaTeX: katex.min.css + katex.min.js + auto-render.min.js
# Mermaid: mermaid.min.js
# highlight.js: highlight.min.js + default.min.css + python.min.js
```

If the libraries are not available locally, the script should:
1. First try to download them via `urllib` (Python stdlib)
2. Cache them in `interactive/.cache/` for future builds
3. If download fails (offline), fall back to CDN `<script src="...">` tags (degraded: requires internet)

Output: `interactive/<bookname>.html`

#### EPUB (`<bookname>.epub`)

Create `build_epub.py` to produce an EPUB 3.0 file with **all math and diagrams pre-rendered** (EPUB readers do not execute JavaScript). The script:

1. Reads all chapter files
2. Converts Markdown to HTML
3. **Pre-renders LaTeX to MathML:**
   ```python
   # pip install latex2mathml
   import latex2mathml.converter
   # Replace $...$ with inline MathML
   # Replace $$...$$ with display MathML
   mathml = latex2mathml.converter.convert(latex_string)
   ```
   If `latex2mathml` is unavailable, fall back to `matplotlib.mathtext` rendering to SVG:
   ```python
   import matplotlib.mathtext
   parser = matplotlib.mathtext.MathTextParser('svg')
   svg_data = parser.parse(latex_string)
   ```
4. **Pre-renders Mermaid to SVG:**
   - Try `subprocess.run(['npx', '-y', '@mermaid-js/mermaid-cli', 'render', ...])` (requires Node.js)
   - If unavailable, try `mermaid-py` Python package
   - If unavailable, keep the diagram source as a styled code block with a note: "[Diagram: view in HTML reader]"
5. **Pre-renders code blocks** with syntax highlighting:
   ```python
   # pip install Pygments
   from pygments import highlight
   from pygments.lexers import PythonLexer
   from pygments.formatters import HtmlFormatter
   highlighted = highlight(code, PythonLexer(), HtmlFormatter(noclasses=True))
   ```
   If Pygments unavailable, use plain `<pre><code>` with monospace styling.
6. Creates EPUB with `ebooklib`:
   - Each chapter group (story + guide + exercises) as a single EPUB chapter with internal anchors, or as three sub-chapters within a chapter group
   - Table of contents (two-level: chapter title → Story/Guide/Exercises)
   - Concept index as a final chapter (hyperlinked)
   - EPUB 3.0 metadata (MathML is natively supported in EPUB 3.0)

**Required Python packages:** `ebooklib`, `markdown`, `latex2mathml` (for math). Optional: `Pygments` (code highlighting), `mermaid-py` or Node.js (diagrams).

Install command generated by the script if deps are missing:
```
pip install ebooklib markdown latex2mathml Pygments
```

Output: `<bookname>.epub`

#### EPUB Validation (`validate_epub.py`)

Create `validate_epub.py` in the book root. This script opens the generated EPUB and checks that all rendering completed correctly. Run it automatically after `build_epub.py` and report results. The script:

1. **Unpacks the EPUB** (it's a ZIP) and iterates over all XHTML content files.
2. **Checks for rendering failures** — scans every XHTML file for:

   | Check | What it catches | How |
   |-------|----------------|-----|
   | Raw LaTeX remnants | `latex2mathml` silently failed or missed a formula | Regex scan for `$...$` or `$$...$$` patterns remaining in the HTML body text (outside `<code>` blocks) |
   | MathML error elements | MathML conversion produced an error marker | Search for `<merror>`, `<mtext>` containing "error", or any element with `class="error"` inside `<math>` blocks |
   | SVG error text | Mermaid CLI produced an error SVG | Search inside `<svg>` elements for `<text>` nodes containing "error", "Parse error", "Syntax error", "Unknown", or "mermaid-error" |
   | Empty SVGs | Mermaid rendered but produced nothing visible | Check `<svg>` elements — flag any with zero `<path>`, `<rect>`, `<circle>`, `<line>`, `<polygon>`, `<text>` children |
   | Fallback markers | Diagram rendering was unavailable and fallback was used | Search for the fallback text `[Diagram: view in HTML reader]` |
   | Broken MathML | Malformed or truncated MathML | Check that every `<math>` tag has a matching `</math>` and contains at least one child element |
   | Missing images | SVG or image references that don't resolve | Check all `<img src="...">` and `<image xlink:href="...">` references against actual files in the EPUB |
   | Code block sanity | Pygments produced empty or error output | Check `<pre>` blocks — flag any that are empty or contain only whitespace |
   | Unclosed delimiters | LaTeX conversion missed a formula because of mismatched `$` | Count unmatched single `$` in body text (outside `<code>`, `<math>`, `<pre>`) |

3. **Produces a validation report** — prints to stdout and writes `epub-validation.md` in the book root:

   ```markdown
   # EPUB Validation Report
   
   **File:** the-eigenvalue-murders.epub
   **Generated:** 2026-05-29 14:32:00
   **Chapters scanned:** 36 (12 stories + 12 guides + 12 exercises)
   
   ## Summary
   
   ✅ LaTeX rendering: 147/147 formulas converted to MathML
   ✅ Mermaid diagrams: 8/8 rendered to SVG
   ⚠️ Code blocks: 23/24 highlighted (1 empty block in chapter_05_guide.md)
   ❌ SVG errors: 1 diagram in chapter_09.md contains error text
   
   ## Issues
   
   ### ❌ Errors (must fix)
   
   1. **chapter_09.md** — SVG at position 3 contains text "Parse error: ..."
      - Source Mermaid block starts with: `graph TD; A[Start] --> ...`
      - Action: fix the Mermaid syntax and rebuild
   
   ### ⚠️ Warnings (review)
   
   1. **chapter_05_guide.md** — Empty `<pre>` block at position 2
      - Likely an empty code fence in the source markdown
      - Action: check source file
   
   ### ✅ Passed
   
   - No raw LaTeX remnants found
   - No MathML errors found
   - No broken MathML structures
   - No missing images
   - No unclosed delimiters
   - No fallback markers
   ```

4. **Exit code:**
   - `0` if all checks pass (warnings are OK)
   - `1` if any errors (❌) are found

5. **Integration with build:** The `build_epub.py` script should call `validate_epub.py` at the end:
   ```python
   import subprocess
   result = subprocess.run([sys.executable, 'validate_epub.py', epub_path])
   if result.returncode != 0:
       print('\n⚠️  EPUB validation found errors. See epub-validation.md')
       print('Fix the source files and rebuild.')
   ```

**No external dependencies** — `validate_epub.py` uses only Python stdlib (`zipfile`, `re`, `xml.etree.ElementTree`, `html.parser`). It does NOT require installing an EPUB validator.

## Important Rules

1. **Technical accuracy is paramount.** Every formula, every code snippet, every reasoning chain must be correct. A didactic book with errors teaches errors. When uncertain, note the uncertainty and flag for human review.

2. **The mystery must work AS A MYSTERY.** If the reader skips the math, they should still enjoy the story. If they engage with the math, they should learn from it. Both layers must function independently.

3. **Watson must be wrong in INTERESTING ways.** His errors should represent real student misconceptions, not strawman mistakes. A reader should nod along with Watson's reasoning before Shaw shows why it fails.

4. **Shaw must explain COMPLETELY.** No hand-waving, no "it's obvious that..." The chain of reasoning must be followable by a student at the target level. If a step requires background knowledge, that background must be provided (in the story or the guide).

5. **The guide is NOT the story retold.** The guide is a clean, textbook-style reference. No narrative. No characters. Just the knowledge, clearly presented.

6. **Exercises test THINKING, not recall.** "What is the formula for X?" is not an exercise. "Under what conditions does X fail, and what would you use instead?" IS an exercise.

7. **Cross-domain transfer is essential.** Every exercise section must include prompts that take the concept outside its home domain. This is where deep understanding forms.

8. **LaTeX must be correct and readable.** Use standard LaTeX notation. Prefer clarity over compactness. Add whitespace in complex expressions. Use `\text{}` for labels within math mode.

9. **Code must be runnable.** If a Python snippet appears, it should work if copy-pasted into a notebook. Include imports. Use standard libraries.

10. **Difficulty must progress.** Chapter 1's mystery and math should be accessible to someone with no prior knowledge of the subject. Later chapters may assume mastery of earlier material.
