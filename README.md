# PocketFlow Builder

PocketFlow Builder is a phone-first architecture canvas for vibe-coding teams.
It turns product ideas into ordered implementation boxes, linked prompts, dependencies,
handoff notes, and clean build packages that can be passed to Codex, another coding
agent, or a teammate.

The app was extracted from PocketFlow as a standalone public package. This repository
contains only the Builder surface and local browser storage helpers. It does not include
private PocketFlow automations, personal archives, contact lists, server URLs, tokens, or
phone-only private data.

## Why It Exists

Teams often lose time because product ideas are discussed in one place, architecture is
sketched somewhere else, prompts are improvised in chat, and implementation order lives
only in someone’s head.

PocketFlow Builder gives the team a compact phone-shaped planning tool:

- Create architecture boxes for UI, backend, database, API, AI-agent prompts, design, security, or custom modules.
- Drag boxes on a free canvas and connect dependencies visually.
- Keep a build order that turns the map into an implementation sequence.
- Write function, character, and prompt instructions per box.
- Link local archive files and notes to each box.
- Export a Markdown handoff package for a coding agent or teammate.
- Work fully in-browser with local storage; no external API is required.

## Public Safety

This public repo is intentionally source-neutral and private-data-free.

- No personal contacts.
- No email recipient lists.
- No production server URLs.
- No API keys or tokens.
- No private phone archive data.
- No Moltbook, newsletter, CRM, or relay automation credentials.

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

The preview is intentionally rendered inside an Android-style phone frame because the
original app is designed for low/mid-range Android phones.

## Build

```bash
npm run lint
npm run build
```

## Repository Map

The `.codex` folder maps the app for coding agents:

- `.codex/codex-map.yaml` routes Builder work.
- `.codex/modules/builder.yaml` lists the module entry points and invariants.
- `.codex/flows/builder_handoff.yaml` describes the main user workflow.
- `.codex/contracts/builder_storage.yaml` describes local storage and file shapes.

## Main Files

- `src/components/BuilderApp.tsx` - the Builder canvas, project editor, export sheet, and box editor.
- `src/utils/storage.ts` - local project/file/folder persistence.
- `src/utils/fileValidation.ts` - file naming, size, and destination helpers.
- `src/utils/spinoSpeech.ts` - local dictation cleanup helpers.
- `src/App.tsx` - standalone phone-frame shell.

## License

Apache-2.0.
