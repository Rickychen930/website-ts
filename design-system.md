# Design System — Paper & Ink

Single source of truth: `src/styles/design-tokens.css`.

## Rules

- Module CSS uses `var(--…)` for colour, spacing, radius, shadow and font. No raw hex or rgb.
- The UI is black, white and grey only. Photos and screenshots stay in colour.
- Light paper is the default. `.dark` (header toggle) and `.band-ink` (ink blocks inside a page) remap the same tokens.
- Fonts are self-hosted in `src/assets/fonts` (the production CSP rejects Google Fonts): Inter, Anton, Martian Mono.
- Text over photos uses the `--media-*` and `--on-media*` tokens.

## Components

| Folder                  | Contents                                                                                                             |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `src/components/ui`     | `Button`, `PillLink`                                                                                                 |
| `src/components/layout` | `Header`, `Footer`, `SectionHead`                                                                                    |
| `src/components/domain` | `WorkCard`                                                                                                           |
| `src/components/motion` | `RevealMedia`, `RevealText`, `RevealWords`, `ScrollWords`, `FadeUp`, `Ribbon`, `ScrollProgress`, `CurtainTransition` |

## Responsive and motion

- Breakpoints: 768px and 640px. Touch targets are at least 44px.
- Every animation respects `prefers-reduced-motion`.
- Photos come from `src/config/projectMedia.ts` and `src/data/home.ts`, as WebP in `public/media/studio`.
