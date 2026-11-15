#!/usr/bin/env python3
"""Generate web/src/tokens.css from Design/tokens.json.

Run from the package root after changing tokens:  python3 Scripts/generate_web_tokens.py

Light is the default. Dark applies when the OS is in Dark Mode, unless the page
sets <html data-theme="light">; <html data-theme="dark"> forces Dark.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS = ROOT / "Design" / "tokens.json"
OUT = ROOT / "web" / "src" / "tokens.css"

# Web type: Inter everywhere so text looks the same on every OS. SF Pro is not
# licensed for web embedding, and system-ui falls back to Segoe UI or Roboto.
FAMILIES = {
    "sans": '"Inter Variable", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, system-ui, sans-serif',
    "rounded": 'ui-rounded, "SF Pro Rounded", "Inter Variable", Inter, system-ui, sans-serif',
    "mono": 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
}

# Inter needs tighter tracking at display sizes to sit like SF Pro (Inter's own dynamic-metrics guidance).
TRACKING = {
    "large-title": "-0.022em", "title1": "-0.021em", "title2": "-0.019em", "title3": "-0.017em",
    "headline": "-0.014em", "body": "-0.011em", "callout": "-0.009em", "subheadline": "-0.006em",
    "footnote": "-0.003em", "caption1": "0", "caption2": "0.006em", "numeric-display": "-0.02em",
}


def css_value(v):
    alias = re.fullmatch(r"\{(.+)\}", v)
    return f"var(--{alias.group(1)})" if alias else v


def themed(tokens, first):
    """Split themed tokens into {theme: [(name, value)]}; a missing theme inherits the first."""
    out = {}
    for tok in tokens:
        v = tok["value"]
        values = {first: v} if isinstance(v, str) else v
        for theme, val in values.items():
            out.setdefault(theme, []).append((tok["name"], css_value(val)))
    return out


def block(selector, pairs, indent=""):
    body = "\n".join(f"{indent}  --{n}: {v};" for n, v in pairs)
    return f"{indent}{selector} {{\n{body}\n{indent}}}"


def main():
    t = json.loads(TOKENS.read_text())
    themes = [th["id"] for th in t["color"]["themes"]]
    first = themes[0]
    colors = themed(t["color"]["tokens"], first)
    shadows = themed(t.get("shadow", {}).get("tokens", []), first)

    def theme_pairs(theme):
        return colors.get(theme, []) + shadows.get(theme, [])

    parts = [
        "/* Lumen — generated from Design/tokens.json by Scripts/generate_web_tokens.py. Do not edit by hand. */",
        "",
        block(f':root,\n[data-theme="{first}"]', theme_pairs(first)).replace("{\n", f"{{\n  color-scheme: {first};\n", 1),
    ]
    for theme in themes[1:]:
        pairs = theme_pairs(theme)
        parts += [
            "",
            f"@media (prefers-color-scheme: {theme}) {{",
            block(f':root:not([data-theme="{first}"])', pairs, "  ").replace("{\n", f"{{\n    color-scheme: {theme};\n", 1),
            "}",
            "",
            block(f'[data-theme="{theme}"]', pairs).replace("{\n", f"{{\n  color-scheme: {theme};\n", 1),
        ]

    lengths = []
    for family in ("spacing", "radius", "size"):
        lengths += [(tok["name"], tok["value"]) for tok in t.get(family, {}).get("tokens", [])]
    lengths += [(f"font-{k}", v) for k, v in FAMILIES.items()]
    parts += ["", block(":root", lengths)]

    # Text styles: the iOS group is the web scale (17px body, as on apple.com), plus the Special group.
    parts += ["", "/* Text styles. Sizes scale with the root font size, so browser zoom and text-size settings apply. */"]
    for group in t["type"]["groups"]:
        if group["name"].startswith("macOS"):
            continue
        for s in group["styles"]:
            name = s["name"].removeprefix("ios-")
            family = s.get("family", group["family"])
            px = float(s["fontSize"].replace("px", ""))
            lh = float(s["lineHeight"].replace("px", "")) / px
            decl = [
                f"font-family: var(--font-{family});",
                f"font-size: {px / 16:g}rem;",
                f"line-height: {lh:.3f};",
                f"font-weight: {s['fontWeight']};",
            ]
            if name in TRACKING and family != "mono":
                decl.append(f"letter-spacing: {TRACKING[name]};")
            if name == "numeric-display":
                decl.append("font-variant-numeric: tabular-nums;")
            parts.append(f".lm-{name} {{ {' '.join(decl)} }}")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(parts) + "\n")
    print(f"Wrote {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
