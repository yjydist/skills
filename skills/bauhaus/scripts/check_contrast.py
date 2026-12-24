"""Check opaque sRGB text pairs against an unrounded contrast threshold.

Uses the W3C relative luminance definition at https://www.w3.org/TR/WCAG22/#dfn-relative-luminance.
With no colors, read the bundled palette. Does not inspect a page or certify it.
"""
from argparse import ArgumentParser
from pathlib import Path
import re


def luminance(color):
    channels = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [x / 12.92 if x <= 0.04045 else ((x + .055) / 1.055) ** 2.4 for x in channels]
    return sum(x * w for x, w in zip(linear, (.2126, .7152, .0722)))


def bundled_pairs():
    css = (Path(__file__).resolve().parents[1] / 'assets' / 'tokens.css').read_text(encoding='utf-8')
    colors = dict(re.findall(r'--ui-([a-z-]+):\s*(#[a-fA-F0-9]{6})\s*;', css))
    for fg, bg in [('ink', 'bg'), ('subtle', 'bg'), ('action', 'bg'), ('error', 'bg'),
                   ('on-action', 'action'), ('on-action', 'action-hover'), ('on-action', 'action-press')]:
        yield f'{fg}/{bg}', colors[fg], colors[bg]


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('colors', nargs='*', help='Optional foreground and background in #RRGGBB format')
    parser.add_argument('--minimum', type=float, choices=(3, 4.5, 7), default=4.5)
    args = parser.parse_args()
    if args.colors:
        if len(args.colors) != 2 or not all(re.fullmatch(r'#[0-9a-fA-F]{6}', s) for s in args.colors):
            parser.error("Provide exactly two opaque colors, e.g. '#171714' '#FFFFFF'.")
        pairs = [('custom', *args.colors)]
    else:
        pairs = bundled_pairs()
    failed = False
    for name, fg, bg in pairs:
        lo, hi = sorted((luminance(fg), luminance(bg)))
        ratio = (hi + .05) / (lo + .05)
        ok = ratio >= args.minimum
        failed |= not ok
        print(f"{'PASS' if ok else 'FAIL'} {name} {fg} {bg} {ratio:.3f}:1 (min {args.minimum:g}:1)")
    return int(failed)


if __name__ == '__main__':
    raise SystemExit(main())
