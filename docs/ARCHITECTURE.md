# Architecture

PocketFlow Builder is intentionally small in this standalone repo. It keeps the core
Builder workflow without carrying the rest of PocketFlow OS.

## Runtime Shape

```mermaid
flowchart TD
  App["App phone-frame shell"] --> Builder["BuilderApp"]
  Builder --> Projects["Builder projects localStorage"]
  Builder --> Files["Linked files metadata localStorage"]
  Builder --> Blobs["Linked file blobs IndexedDB"]
  Builder --> Notes["Linked notes localStorage"]
  Builder --> Export["Markdown handoff package"]
```

## Data Model

The central object is `BuilderProject`:

- `projectName`
- `description`
- ordered `boxes`
- visual `connections`
- timestamps

Each `ArchitectureBox` stores:

- box identity and type
- title and description
- implementation instructions
- agent prompt
- canvas position
- build order
- linked file IDs
- linked note IDs

## Design Boundary

This standalone repo does not include:

- phone-native Android bridges beyond optional dictation bridge typing
- remote relay servers
- newsletters
- CRM lists
- user archives
- local LLM runtime
- private PocketFlow settings

## Extension Points

Good next additions should stay modular:

- import/export JSON project files
- multiple theme presets
- GitHub issue/PR handoff exporter
- Markdown template editor
- team-safe sync provider
- offline-first PWA manifest
