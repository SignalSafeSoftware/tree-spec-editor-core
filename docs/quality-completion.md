# Complete package verification

The package's normal `yarn test:coverage` command requires 100% statements,
branches, functions and lines per file for authored runtime and package tooling.
It also runs the native Node test runner against the actual Vitest configuration,
requiring 100% lines, branches and functions and producing `coverage/config.lcov`.
Vitest does not instrument its own configuration despite an explicit include;
the separate configuration-contract test checks its aliases, test ownership,
coverage reports and strict thresholds.

The required SonarCloud job preserves the Node 22/24 lint, type, build, test and
installed-package smoke matrices and the independent full-lock advisory audit.
It executes the shared Python completion verifier's own branch-covered tests in
an isolated environment using hash-pinned tooling. Its XML report, implementation,
tests and requirements are indexed alongside the existing JavaScript sources and
reports. The policy mirror is synchronized from the canonical shared skill with
preservation preflight; custom changes must be reviewed before replacement.

`sonar-coverage.json` records the real three native reports. The inventory checker
enumerates tracked authored executable code and rejects missing or empty coverage,
uncovered counters and source ownership gaps. The sole non-executable exception
is `src/index.ts`, a static named/type re-export barrel with no executable
expressions or function bodies; native V8 reports zero eligible lines. Each target
module, the root boundary and installed root exports are tested. There are no
runtime/tooling coverage exclusions or source-to-test reclassifications.

This project's existing Sonar GitHub binding rejects pull-request lookup. CI
therefore explicitly analyzes the actual PR checkout under its real head branch,
and the completion verifier queries that same **branch**. The scanner receives
the actual checkout SHA, including GitHub's test merge revision. Default pushes
use their actual branch. A tag can analyze the real default branch only after its
commit matches a freshly fetched default head; this prevents an older tag from
replacing current default-branch evidence.

After scanning, the shared verifier requires the matching analysis identity,
active issues including Accepted records, hotspot review, raw overall/new coverage
and overall/new dependency-risk inventories. Unknown or inaccessible provider
results fail the job. An absent analysis credential or an untrusted fork cannot
qualify as completed verification. Existing authorized read credentials may be
routed through `SONAR_READ_TOKEN`; this does not provision permissions. Coverage
and completion evidence are uploaded even when verification fails. A local 100%
report establishes native coverage only; final qualification also requires fresh
hosted evidence for the merged default revision.

Changing the test scripts changes the normal archive's `package.json`. The
checked-in `release-artifact.json` records the rebuilt candidate's actual hash.
The archive retains the package's normal allowlist and installed declaration and
runtime checks; this verification does not publish a release or tag.
