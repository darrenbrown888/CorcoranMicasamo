# micasamo

Greenfield project. Stack and conventions are TBD — propose defaults when starting new work.

## Skills

This project installs one skill at `.claude/skills/ui-ux-pro-max/`:

- **ui-ux-pro-max** — auto-activates on any UI/UX work. Invoke it (via the `Skill` tool) at the start of any task involving:
  - building or modifying components, pages, layouts
  - design systems, theming, typography, color, spacing
  - "make it look better", visual polish, motion, accessibility
  - responsive behavior or any frontend visual change

If a request even brushes against UI, load `ui-ux-pro-max` before writing code.

## MCP servers

- **stitch** — Google Stitch MCP (`@google/stitch-mcp`). Used by the `ui-ux-pro-max` skill for layout/mockup generation.
- **geo-optimizer** — Causabi GEO Optimizer MCP (`geo-optimizer-mcp`). Audits and fixes AI-search visibility (ChatGPT, Perplexity, Claude, Gemini). Tools:
  - `get_product_guide` — workflow overview, run this first when unsure where to start
  - `analyze_geo_score` — 0–100 GEO score + breakdown for an existing domain
  - `get_geo_fixes` — copy-paste robots.txt, Schema.org, FAQ, llms.txt fixes
  - `make_site_geo_ready` — generate all GEO assets for a new site in one shot
  - `suggest_monitoring_config` — AI monitoring config for a business

Both servers are defined in `.mcp.json` and enabled via `.claude/settings.json` (`enabledMcpjsonServers`).

Project-scoped MCP servers require approval on first use — accept the prompt the first time tools like `mcp__stitch__*` or `mcp__geo-optimizer__*` are called.

## Conventions

- No frameworks committed yet. When scaffolding, default to Next.js App Router + Tailwind v4 + shadcn/ui unless the user steers otherwise.
- Keep `.claude/` (skills + settings) and `.mcp.json` checked in so collaborators get the same setup.
