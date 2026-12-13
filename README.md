<picture>
  <source media="(max-width: 600px)" srcset="assets/brand/hero-mobile.svg">
  <img src="assets/brand/hero.svg" alt="Glowup UI — Your app works. Now make it look incredible." width="1280">
</picture>

# Glowup UI — frontend design skill for existing apps

**UI redesign with preservation checks.** Glowup UI is an MIT-licensed Agent Skill for AI coding agents. It focuses on improving composition, typography, navigation and shared components in existing web apps while retaining routes, content, data and behavior. It also supports new apps (**CREATE**) and focused polish (**REFINE**).

**[Grok Build](#grok-build)** · Refine an existing interface in the terminal or Agents Window.

Use it with Claude Code, Codex, OpenCode or GitHub Copilot through one canonical skill. Installation is tested; native activation and a comparative design-quality advantage remain unverified. [Compatibility and evidence →](docs/compatibility.md)

[![CI](https://github.com/avivgerz-hue/glowup-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/avivgerz-hue/glowup-ui/actions/workflows/ci.yml) · [v0.1.2 · Public Preview](https://github.com/avivgerz-hue/glowup-ui/releases/tag/v0.1.2) · [MIT](LICENSE)

**Skill source:** [published v0.1.2 skill](https://github.com/avivgerz-hue/glowup-ui/blob/v0.1.2/skills/glowup-ui/SKILL.md) · [development instructions](skills/glowup-ui/SKILL.md). These links identify the canonical Agent Skill maintained in this repository; the tagged source matches the pinned installation commands below.

**v0.1.2 (published):** [engineering fixes and verification limits](docs/release/NOTES-v0.1.2.md). It adds an opt-in DOM accessibility audit (`screenshot.mjs --a11y`, 18 rules whose critical/serious findings become REFINE blockers) and corrects several defects it found in the skill itself — including a palette contrast check that never compared a filled action against its own page. The commands below use the published v0.1.2 tag, which was installed, hash-compared and removed from a clean directory after publication.

## Try it in your app

From your project, with Node 20+ and Git:

```bash
npx --yes --package=git+https://github.com/avivgerz-hue/glowup-ui.git#v0.1.2 glowup-ui install --agent codex --scope project
```

This installs `.agents/skills/glowup-ui/SKILL.md` in that project. End the old agent session and start a new trusted Codex conversation in the same app root; then ask:

```text
$glowup-ui Transform this app across all pages. Improve composition, navigation,
 typography and shared components. Preserve routes, content, APIs and behavior.
 Inspect matching desktop and mobile screenshots before and after.
```

Claude Code: replace `codex` with `claude`, then invoke `/glowup-ui`. OpenCode uses `--agent opencode`; VS Code Copilot uses `--agent copilot`. Their loading conventions vary: follow the [host-specific first-use steps](docs/installation.md#confirm-installation-then-load-the-skill), rather than assuming the Codex prompt works everywhere. The command runs our installer from the tagged GitHub source; **no npm publication is implied**. [Other agents, updates, safe uninstall and troubleshooting →](docs/installation.md)

### Or use the standard skills CLI

With Node **22.20+** and Git, from your app's root (project scope; telemetry disabled):

```bash
DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 npx --yes skills@1.7.4 add 'avivgerz-hue/glowup-ui#v0.1.2' --skill glowup-ui -a codex --copy
```

Both the CLI and skill release are pinned. For Claude Code, use `-a claude-code`. The standard CLI can replace existing copies; review them first and use one installer per destination. Our installer above supports Node 20+ and recoverable backups. Installation is not native activation proof. [Removal, compatibility and skills.sh indexing →](docs/installation.md#optional-standard-installer)

Skill listed but not used? [Confirm full instruction loading, inspect candidate copies, and uninstall safely →](docs/installation.md#confirm-installation-then-load-the-skill). Discovery and the agent saying “I used Glowup” are not activation proof.

For a first trial, choose a disposable copy or a clean branch of your app. Start with one page using REFINE, or explicitly request TRANSFORM for a full redesign. Save the original views, verify that the agent read the instructions and selected reference, then inspect the actual result and run the app's checks. [Short independent testing guide →](docs/INDEPENDENT-TESTING.md) · [Reproducible two-session redesign challenge →](docs/REDESIGN-CHALLENGE.md)

## Inspect the examples

**Real renders. Fictional data. Maintainer examples, not controlled agent benchmarks.**

![Before and after: the same Plotline dashboard, plain output on the left and an editorial redesign on the right](assets/marketing/hero-desktop.png)

Fresh Chromium captures of the bundled source, composited side by side. Routes, copy, data and
behaviour are unchanged; each version passes its original 12 behavior tests.
[Source, exact provenance and reproduction](docs/examples.md).

<details><summary>Compare the phone layouts · 390 × 844</summary>

![Phone layouts: original, transformed, and a CREATE example, all at 390px wide](assets/marketing/hero-phone.png)

</details>

### CREATE · start with a point of view

![Margin finance workspace: one dominant balance and trend, quieter monthly context and aligned activity](assets/examples/create-desktop.png)

**Margin**, a maintainer-directed CREATE example with search, category filtering, a validated transaction dialog and local preferences. [Phone view](assets/examples/create-mobile.png) · [Run the app and inspect its brief](demo/create-ledger/README.md). It demonstrates a finance-specific composition, not a bank connection or a measured model-quality gain.

### Choose the right scope

| Mode | Ask for | Preserve |
|---|---|---|
| **CREATE** | A new application with a coherent layout and shared components from the first pass | The brief, content and chosen stack |
| **TRANSFORM** | A substantial redesign across the existing app | Routes, data, APIs, behavior and brand constraints |
| **REFINE** | Fix observed weaknesses in an already-designed interface | Its identity and composition |

REFINE is the preservation-focused scope of TRANSFORM, not a second competing design system. [See the restrained example](docs/examples.md#refine--retain-the-identity): a larger logout target and keyboard-accessible chart, with the palette, type and original tests unchanged.

```text
/glowup-ui Create an event-planning app with Dashboard, Events and Guests.
Include search, RSVP validation and responsive layouts.
```

```text
$glowup-ui Refine the settings and project views. Keep the existing palette,
typography and layout. Fix evidenced spacing, focus and phone usability issues.
```

## How it works

The agent reads one concise workflow, inspects the project, chooses a product-appropriate composition, implements shared primitives, and checks real desktop/phone views. Optional Node helpers provide design recipes, contrast-checked directions, a small starter, starting-state checkpoints and rendered issue reports. Detailed references load only when relevant.

An existing app keeps its framework and working logic. The agent is instructed to preserve routes, handlers, data, content and tests. Checkpoints, original tests and browser review help detect regressions; they do not guarantee every change is safe or aesthetically better. Review the diff.

## Coding-agent support

| Agent | Installer selection | Explicit request | Evidence |
|---|---|---|---|
| [**Grok Build**](#grok-build) | `scripts/install-grok.mjs` | `/glowup-ui` | Copy checked, activation unverified |
| Claude Code | `--agent claude` | `/glowup-ui` | Installer tested |
| OpenAI Codex | `--agent codex` | `$glowup-ui` | Installer tested |
| OpenCode, Gemini CLI, Copilot, VS Code, Pi, Vibe, Goose, Roo | [Selections and paths](docs/compatibility.md) | Host-specific | Installer tested; runtime varies |

One canonical skill, no separate prompt forks. **Installation and discovery are not proof of full instruction loading.** Current authenticated native activation and a controlled design-quality advantage remain unverified. Antigravity and other unverified hosts have no guessed aliases. [Full compatibility and limits](docs/compatibility.md) · [Verify activation](docs/ACTIVATION-DEBUG.md).

### Grok Build

From a checkout of [this repository](https://github.com/avivgerz-hue/glowup-ui), run the installer with Node.js 20+ and the path to your existing app. Choose the surface you use.

```sh
# Terminal UI
node scripts/install-grok.mjs "/path/to/app"

# Agents Window
node scripts/install-grok.mjs --window "/path/to/app"
```

The [Terminal UI](https://docs.grok.com/build/features/skills-plugins-marketplaces) reads `.grok/skills/glowup-ui/`. The [Agents Window](https://docs.grok.com/build/agents-window/skills) reads `.agents/skills/glowup-ui/`, a path shared with other agents. The installer includes the full skill folder with references, assets and scripts.

Add `--check` to either command to verify an installation without writing files. A matching copy is safe to reinstall. If the contents differ, review the existing directory before moving it aside. Open a new session in the app root and look for `/glowup-ui` in the slash menu. Try this request.

```text
/glowup-ui Refine the settings page hierarchy. Preserve routes, labels, keyboard navigation and save behavior.
```

Run `node --test scripts/test-grok.mjs` to check both installation paths and conflict handling offline. Live Grok Build activation and execution remain unverified.

## Build with us

- [Contributing and development checks](CONTRIBUTING.md)
- [Try the independent testing guide](docs/INDEPENDENT-TESTING.md) · [Share an installation result or real example](docs/feedback.md)
- [Report a bug or suggest a feature](https://github.com/avivgerz-hue/glowup-ui/issues/new/choose) · [Security reporting](SECURITY.md)
- [Benchmarks and independent review](benchmarks/PAIRED-EVALUATION.md) · [Research](docs/research/open-source-skill-landscape.md)
- [Roadmap](docs/ROADMAP.md) · [Changelog](CHANGELOG.md) · [Releases](https://github.com/avivgerz-hue/glowup-ui/releases)

Public preview. No guaranteed automatic activation, universal agent support, quality scores or speedups. The optional starter uses React/Vite; the workflow can adapt to the existing stack. Browser capture needs an available browser or optional Playwright and never installs it silently. Your coding agent has its own authentication and model costs.
