# Development rules

## Scope

`@signalsafe/tree-spec-editor-core` is the framework-free editor model: tree state, adapters, history, merge and layout helpers over `@signalsafe/tree-spec`. It must not import React, DOM APIs or UI-kit code; presentation belongs to `tree-spec-editor-react` and `tree-spec-editor`.

- Reuse `@signalsafe/tree-spec` for parsing, constants and lint instead of re-implementing wire rules. Graph rules that exist in both packages must have one owner (tree-spec).
- Keep `@signalsafe/tree-spec` on the current minor range. On 0.x, `^0.3.x` cannot resolve 0.4.x and installs a second copy in consumers.
- Public API is the root export; do not add re-exports or compatibility aliases. `tests/package-boundary.test.ts` guards the boundary.

## Quality gates

Run `yarn typecheck`, `yarn test:coverage` and `yarn smoke:package`.

## Releases

Follow `.codex/skills/ecosystem-release/SKILL.md`. Release order: tree-spec, editor-core, editor-react, editor, then hosts. Never tag, publish or push without explicit user approval.

<!-- shared-sonar-policy:start -->

## Required Sonar and dependency verification

Before completing package code, configuration or dependency changes, read and
follow the
[shared Sonar code and dependency audit](.codex/skills/sonar-code-audit/SKILL.md).
This is a required completion and merge check, even when CI and the quality
gate pass.

Use fresh evidence for the final revision and inspect code issues, security
hotspots and the separate dependency-risk inventory, including new advisories
against unchanged dependencies. Cover owned languages/manifests and
direct/transitive production/development dependencies. Reconcile repository and
provider inventories. Require zero unresolved actionable findings/risks and 100%
overall/new coverage for eligible owned authored executable code, including
scripts/examples and nested languages. Enforce raw uncovered counts and complete
inventories in CI; a runtime-only report or rounded badge is insufficient. Fix
all in-scope findings or record an evidence-backed, properly reviewed false-positive
or safe disposition; Accepted genuine risk remains incomplete. Explicitly report remaining
risks and unavailable verification. Preserve stronger existing gates and run the
owning package's required checks. A skill instruction or passing gate does not
establish that the actual findings were reviewed.

Enforce the shared OIDC publication policy in required CI and every eligible
publication path. Reject token fallbacks and unexpected/wildcard/obsolete trusted
publishers. Publishing requires a complete reviewed registry inventory no older
than seven days; recorded evidence is not a live registry query. Keep archived
and RuleAtlas repositories excluded and preserve stronger package requirements.
<!-- shared-sonar-policy:end -->

## Generated code

When preparing a commit, reviewing generated files or changing generation or artifact tracking, follow [Generated code hygiene](.codex/skills/generated-code-hygiene/SKILL.md).
