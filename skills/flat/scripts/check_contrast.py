"""Check the Flat palette or a pair of opaque sRGB colors."""
import argparse
from pathlib import Path
import re

HEX = r"#[0-9a-fA-F]{6}"
TEXT = [
    (fg, bg)
    for fg in ("ink", "muted", "action", "error")
    for bg in ("bg", "surface")
] + [("on-action", state) for state in ("action", "hover", "press")] + [("ink", "tint")]
CUES = [(fg, bg) for fg in ("edge", "focus") for bg in ("bg", "surface")]


def luminance(hex_color):
    channels = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return sum(x * weight for x, weight in zip(linear, (0.2126, 0.7152, 0.0722)))


def defaults():
    path = Path(__file__).resolve().parents[1] / "assets" / "tokens.css"
    css = re.sub(r"/\*.*?\*/", "", path.read_text(encoding="utf-8"), flags=re.S)
    colors = dict(re.findall(r"--fl-([a-z-]+)\s*:\s*(" + HEX + r")\s*(?=[;}])", css))
    missing = {role for pair in TEXT + CUES for role in pair} - colors.keys()
    if missing:
        raise ValueError(f"Expected #RRGGBB in {path} for {', '.join(sorted(missing))}")
    for pairs, minimum in ((TEXT, 4.5), (CUES, 3)):
        for fg, bg in pairs:
            yield f"{fg}/{bg}", colors[fg], colors[bg], minimum


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("colors", nargs="*", help="Optional foreground and background in #RRGGBB")
    parser.add_argument("--minimum", type=float, choices=(3, 4.5, 7),
                        help="Threshold for a custom pair (default 4.5)")
    args = parser.parse_args()
    if args.colors:
        if len(args.colors) != 2 or not all(re.fullmatch(HEX, c) for c in args.colors):
            parser.error("Provide two opaque colors, e.g. '#132B49' '#FFFFFF'")
        checks = [("custom", *args.colors, args.minimum or 4.5)]
    elif args.minimum is not None:
        parser.error("--minimum requires a custom color pair")
    else:
        try:
            checks = list(defaults())
        except (OSError, ValueError) as exc:
            parser.error(str(exc))

    failed = False
    for name, fg, bg, minimum in checks:
        lo, hi = sorted((luminance(fg), luminance(bg)))
        ratio = (hi + 0.05) / (lo + 0.05)
        passed = ratio >= minimum
        failed |= not passed
        print(f"{'PASS' if passed else 'FAIL'} {name} {fg} {bg} {ratio:.3f}:1 (min {minimum:g}:1)")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
