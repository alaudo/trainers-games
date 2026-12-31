#!/usr/bin/env python3
"""Inline css + data + sync + app into the template -> expresiones-trainer.html (single file)."""
import pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, BUILD = ROOT / 'src', ROOT / 'build'


def rd(p):
    return p.read_text(encoding='utf-8')


def js_safe(s):
    # keep inline <script> content from closing the tag or breaking on JS line separators
    return s.replace('</', '<\\/').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')


def main():
    data = rd(BUILD / 'data.json').strip()
    app = rd(SRC / 'app-core.js') + '\n' + rd(SRC / 'app-ui.js')
    out = rd(SRC / 'template.html')
    for ph, val in (('/*__CSS__*/', rd(SRC / 'style.css')), ('/*__SYNC__*/', js_safe(rd(SRC / 'sync.js'))),
                    ('/*__DATA__*/', js_safe(data)), ('/*__APP__*/', js_safe(app))):
        if out.count(ph) != 1:
            sys.exit('placeholder %s found %d times' % (ph, out.count(ph)))
        out = out.replace(ph, val)
    dst = ROOT / 'expresiones-trainer.html'
    dst.write_text(out, encoding='utf-8', newline='\n')
    print('wrote %s (%d bytes)' % (dst, dst.stat().st_size))


if __name__ == '__main__':
    main()
