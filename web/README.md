# Lumen for the web

Lumen's tokens, Liquid Glass look and components for web apps, generated from the same `Design/tokens.json` as the LumenDesign Swift package. It ships three layers you can use separately:

- `tokens.css`: every token as a CSS custom property, Light and Dark, plus the text-style classes (`.lm-body`, `.lm-title2`, …)
- `lumen.css`: component styles (`.lm-btn`, `.lm-glass`, `.lm-section-body`, …) that work in plain HTML or any framework
- React components: thin, accessible wrappers over those classes

## Install

The package lives in the `web/` folder of this repo. Until it's published to npm, build it and depend on the folder:

```bash
cd web && npm install && npm run build
# in your app
npm install ../path/to/lumen/web
```

Once published: `npm install @jbcrane13/lumen-web`.

```tsx
// once, at your app's entry
import "@jbcrane13/lumen-web/fonts.css";   // Inter, self-hosted
import "@jbcrane13/lumen-web/styles.css";  // tokens + components
```

Put `class="lm-app"` on `<body>`. It sets the `bg-grouped` ground, Inter, and the default text style. Use `lm-app--plain` for `bg` or `lm-app--window` for desktop window chrome.

## Theme

Light and Dark follow the OS by default. To let people choose:

```ts
import { setTheme } from "@jbcrane13/lumen-web";
setTheme("dark");   // "light" | "dark" | "system"
```

This sets `<html data-theme>`. Without JavaScript you can write the attribute yourself.

## Components

```tsx
import { Button, List, ListSection, ListRow, Toggle, SettingsIcon } from "@jbcrane13/lumen-web";

<List>
  <ListSection title="Account" footer="Signed in as blake@example.com">
    <ListRow title="Profile" subtitle="Name, photo, email" icon={<SettingsIcon><UserIcon /></SettingsIcon>} href="/profile" />
    <ListRow title="Notifications" accessory={<Toggle checked={on} onChange={setOn} aria-label="Notifications" />} />
  </ListSection>
  <ListSection>
    <ListRow title="Sign Out" destructive onClick={signOut} />
  </ListSection>
</List>

<Button variant="prominent" size="large">Continue</Button>
```

| Component | Use |
| --- | --- |
| `Button`, `LinkButton` | `variant`: `prominent` (one per screen), `glass`, `bordered`, `plain`. `size`: `regular`, `large`, `compact`. `iconOnly` + `aria-label` for icon buttons. |
| `Toggle` | `role="switch"`; pass `label` or `aria-label`. |
| `SegmentedControl` | `role="radiogroup"`; arrow keys move the selection. |
| `SearchField` | Capsule search input with a clear button; `appearance="glass"` over content, `"fill"` inside it. |
| `List`, `ListSection`, `ListRow` | Inset-grouped sections. A row with `href` or `onClick` gets a chevron. |
| `Card` | Opaque `surface` card; `hover` lifts it on desktop. |
| `StatusLabel` | Success / warning / danger text that always carries its symbol. |
| `SettingsIcon` | Accent tile for a row's leading icon. |
| `Glass` | The glass stand-in for your own floating chrome (`thickness="thick"` for panels with text). |
| `Toolbar`, `ToolbarGroup`, `ToolbarItem`, `LargeTitle` | Sticky top bar with floating glass groups. |
| `TabBar` | Floating glass tab bar for phone widths; hides from 768px by default. |
| `SplitView`, `Sidebar`, `SidebarSection`, `SidebarItem` | Sidebar + detail for wide screens; the sidebar hides below 768px by default. |
| `Sheet` | Modal sheet on the native `<dialog>`: focus trap, Escape and scrim close it. `glass` for partial-height sheets. |

Icons: Lumen doesn't ship an icon set. [Lucide](https://lucide.dev) (`lucide-react`) matches SF Symbols' outline style closely; use 1.9 stroke width.

## How the web differs from SwiftUI

- **Type.** SF Pro can't be embedded on the web, so Lumen uses Inter everywhere, with slightly tighter tracking at large sizes to sit like SF Pro. The type scale is the iOS one (17px body), which is also what apple.com uses. Sizes are in `rem`, so browser text size and zoom apply.
- **Glass.** Browsers can't render Liquid Glass. `.lm-glass` is a frosted stand-in (`backdrop-filter`, a rim, a top highlight). When `backdrop-filter` isn't supported, or the person turns on Reduce Transparency, glass becomes opaque `surface`. Increase Contrast swaps the rims for solid hairlines.
- **Navigation.** Phones get the floating tab bar, wider screens get the sidebar, like `.tabViewStyle(.sidebarAdaptable)`.
- **Motion.** Springs are approximated with CSS easing, and all of it turns off under Reduce Motion.

## Working on it

```bash
npm run dev          # catalog page at http://localhost:5173 (demo/main.tsx)
npm run build        # regenerates tokens.css from Design/tokens.json, then builds dist/
npm run typecheck
```

Never edit `src/tokens.css` by hand. Change `Design/tokens.json`, then run `python3 Scripts/generate_tokens.py` (Swift) and `npm run tokens` (web) so both platforms stay in step.
