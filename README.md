# PocketFlow Builder

PocketFlow Builder is a phone-first architecture and prompt-planning canvas by
Tanuki Labs. It helps builders turn a rough idea into a clean implementation map:
visual boxes, ordered steps, linked resources, reusable prompts, acceptance criteria,
and handoff packages that can be given to Codex, a local LLM, or a teammate.

It was extracted from the public-safe PocketFlow system as a standalone app for
vibe-coding teams, hackers, and product builders who want a lightweight planning
tool that works anywhere, including on low and mid-range Android phones.

[Tanuki Labs](https://www.tanukilabs.fun) ·
[PocketFlow public system](https://github.com/tommasoedoardoressia99-pixel/PocketFlowFinal)

## Screenshots

### Visual Architecture Canvas

![PocketFlow Builder canvas graph](docs/screenshots/builder-canvas.png)

### Ordered Build Plan

![PocketFlow Builder ordered box list](docs/screenshots/builder-order-view.png)

### Box Editor With Linked Context

![PocketFlow Builder box editor with linked MemoPad context](docs/screenshots/builder-box-editor.png)

## The Idea

Good builds usually fail before code starts: the plan is scattered, dependencies are
unclear, prompts are improvised, and assets live in random folders. PocketFlow Builder
compresses that planning work into one interactive phone canvas.

Each box is a small implementation contract. You define what the box is, why it exists,
what it depends on, what the agent or developer should build, and how success will be
checked. The complete canvas becomes a build route instead of a loose chat history.

## What A Box Can Hold

- Build order and system-generated box ID.
- Type, such as screen, route, API, database, AI prompt, design, security, or custom.
- Function and objective.
- Agent character or implementation role.
- Codex-ready prompt instructions.
- Dependencies and linked boxes.
- Acceptance criteria.
- Expected deliverables.
- Linked Archive files and project assets.
- Linked MemoPad notes, summaries, tasks, or voice-captured context.

## Core Workflow

1. Create a project for the product, feature, automation, or experiment.
2. Add boxes for every important screen, data flow, prompt, backend route, or agent.
3. Arrange the boxes on the visual canvas and connect dependencies.
4. Fill each box with instructions, constraints, resources, and acceptance criteria.
5. Link notes and files from the surrounding PocketFlow workspace when available.
6. Export a Markdown handoff package that another builder or coding agent can execute.

## How It Connects To PocketFlow

Inside the full PocketFlow system, Builder works as the planning layer:

- **MemoPad** captures notes, meeting thoughts, voice dictation, tasks, and summaries.
- **Archive** stores files, assets, references, and build resources.
- **Builder** turns those inputs into structured boxes and agent-ready prompts.
- **Baloss LLM / local agents** can read the exported plan and help generate or refine
  implementation steps without relying on external APIs for every small decision.

This standalone public repo keeps the Builder experience while removing private phone
data, personal archives, automations, contacts, server connections, and credentials.

## Why Phone-First

PocketFlow started as an experiment in making a second-hand Android phone useful as a
portable build console. Builder follows that constraint: the interface is designed to
fit a phone, stay readable on a small screen, and let a team plan or revise work while
moving, commuting, or prototyping away from a laptop.

## Public Safety

This repository is intentionally clean for public use.

- No personal contacts.
- No email recipient lists.
- No production server URLs.
- No API keys or tokens.
- No private phone archive data.
- No private newsletter, CRM, relay, or automation credentials.

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

The preview renders inside an Android-style phone frame because the original app is
designed for phone use.

## Quality Checks

```bash
npm run lint
npm run build
```

## Repository Map

The `.codex` folder maps the app for coding agents:

- `.codex/codex-map.yaml` routes Builder work.
- `.codex/modules/builder.yaml` lists module entry points and invariants.
- `.codex/flows/builder_handoff.yaml` describes the core handoff workflow.
- `.codex/contracts/builder_storage.yaml` describes local storage and file shapes.

## Main Files

- `src/components/BuilderApp.tsx` - canvas, build order, project editor, box editor,
  context linking, and export sheet.
- `src/utils/storage.ts` - local project, file, folder, and note persistence.
- `src/utils/fileValidation.ts` - file naming, size, and destination helpers.
- `src/utils/spinoSpeech.ts` - local dictation cleanup helpers.
- `src/App.tsx` - standalone phone-frame shell.

## License

Apache-2.0.
