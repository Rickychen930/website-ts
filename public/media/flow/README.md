# Site media (`public/media/flow`)

Only what the site actually renders lives here. Project covers are real
screenshots in `public/images/projects/`; these files are the ambient footage
and fallback covers.

| File                                 | Used for                              |
| ------------------------------------ | ------------------------------------- |
| `datacentre-campus`                  | Projects page header                  |
| `neural-network`                     | Skills background                     |
| `signal-lost`                        | 404 page + fallback cover             |
| `dev-desk-night`, `circuit-macro`    | Fallback covers (projects w/o shot)   |
| `server-rack`, `mobile-prototype`    | Fallback covers                       |
| `fibre-optics`, `ai-chip`            | Fallback covers                       |
| `holo-interface`                     | Fallback cover                        |
| `mascot-kobi`, `mascot-kobi-full`    | Chatbot mascot (images only)          |
| `hero-silicon-dawn.jpg`              | Link-preview (og:image) only          |

Each video has a matching `<id>.jpg` poster (first frame). Prompts for the
footage are in `src/config/flowMedia.ts`.

**Spec:** Full HD (1920×1080 or 1080×1920), 30 fps, H.264, no audio, 8 s loop.
Replace a file by saving over it with the same name. Do not change
`playbackRate` in code.
