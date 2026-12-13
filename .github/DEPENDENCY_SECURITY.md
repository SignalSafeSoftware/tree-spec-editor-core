# Dependency security

Maintainer: SignalSafeSoftware repository owners. Review this baseline monthly and
when workflows, package managers, default branches or publishing methods change.

## Protection baseline

- Dependabot alerts, dependency graph and automatic security updates are enabled.
- `.github/dependabot.yml` schedules version updates for the repository's owned
  manifests and workflows. Keep documented compatibility ignores; a major upgrade
  requires its normal coordinated migration.
- Every pull request runs `Dependency review`: GitHub dependency review (new high/critical vulnerabilities in runtime, development and unknown scopes).
- The default branch (`main`) uses the `Dependency protection`
  repository ruleset: pull requests, resolved conversations and required checks;
  deletion and force pushes are blocked. No routine bypass is configured.
- Independent review is required where the project's contribution instructions
  require it. The ruleset does not require an unavailable second maintainer's
  approval in this single-maintainer organization.

## Required check contexts

- `Checks (Node 22)`
- `Checks (Node 24)`
- `Dependency review`
- `Smoke package (Node 22)`
- `Smoke package (Node 24)`
- `SonarCloud scan`
- `Tests (Node 22)`
- `Tests (Node 24)`

These names match GitHub Actions check contexts. After a workflow/job rename,
update the ruleset in repository Settings → Rules before relying on the new name.
Keep required workflows eligible for every pull request to the protected branch;
workflow-level path filters can otherwise leave required checks pending forever.

## Handling dependency updates

Inspect the release notes and dependency diff. Merge only after the required and
applicable checks pass. Major versions, peer/runtime changes and documented
compatibility exceptions require review and relevant integration verification;
no blanket Dependabot auto-merge is configured. Vulnerability alerts can exist
before a patch is available; enabling protection does not resolve that backlog.
Do not dismiss an alert merely to obtain a passing check.

## npm publishing

Publishing uses the configured GitHub Actions trusted publisher and short-lived
OIDC credentials. A successful tagged OIDC publication was verified during the
November 2026 migration. npm publishing jobs do not read `NPM_TOKEN` or
`NODE_AUTH_TOKEN` secrets. Keep registry-install credentials separate from
publishing and never restore a permanent publish token as a fallback.

## Complete dependency verification

The existing required `SonarCloud scan` context requires every existing check,
coverage matrix, installed package smoke check and `Full dependency advisory audit`
to succeed. Failed or skipped prerequisites fail the scan explicitly. Yarn installs
skip dependency lifecycle scripts; package builds run explicitly. The owning npm
11.21.2 audit enumerates every exact registry version in the complete Yarn lock,
including optional packages for other platforms and all advisory severities. The
only manifest/lock is the root npm package and Yarn lock; there is no Python or
nested package. Existing dependency review, fork guards, publication guards and
historical release seals are retained. Local advisory results do not establish
Sonar malicious-package, prohibited-license or vulnerability inventory status.

## Picomatch usage review — 2026-12-13

The existing lock retains Picomatch 4.0.7 through development Vite 8.3.8,
Vitest 5.0.5 and tinyglobby 0.2.17. The active
[CVE-2026-138148](https://github.com/advisories/GHSA-xf29-59h2-f9gj)
affects glob deny matching of attacker-controlled names containing line terminators.
No released fix was identified; the registry latest remains 4.0.7. npm's zero
advisory result does not dismiss this separate provider risk.

The package exports pure TypeScript editor operations and has no filesystem/glob,
archive extraction or HTTP file-serving API. A normal installed production
artifact contains no Picomatch, Vite, Vitest or Undici. Vitest uses trusted
checked-in include/coverage selectors over repository files; JSON tree identifiers,
labels and user content never become filesystem names, glob patterns or archive
entries. `vitest run` uses Vite's internal module runner without `--ui`, browser
mode or a configured externally listening server. Vite's `fsDenyGlob` participates
in its HTTP file-loading access check; the package has no dev-server command or
hosted fixture route exposing that path. The package smoke helper extracts no
untrusted archive: it lists and installs an archive just built from this package.
These specific paths support a narrow Safe candidate, pending independent review
and the provider's authorized disposition. Development scope alone is not the
reason. Re-review on a maintained patch, untrusted filesystem/archive inputs,
new HTTP/UI/browser/dev-server exposure, selector changes or runtime dependency
changes.

The separate
[CVE-2026-112366](https://github.com/advisories/GHSA-fc5q-39xc-vjpf)
was withdrawn as not a security issue. Its FalsePositive assessment is distinct
from the active advisory. No provider status was changed by this local review.

## Normal artifact verification

The normal build now applies the same ESM-relative-import correction that the
existing package smoke helper already applied. Previously `npm pack` ran prepare,
which rebuilt extensionless relative imports after the smoke-only correction.
The normal built archive now imports under Node without that smoke-only step.
The production model source, root export contract, runtime dependency declarations,
version and historical artifact seal are unchanged. New normal artifacts are
identified separately in the remediation evidence; no registry publication or
host adoption is implied.

## Portable archive-listing command review

The package smoke checker retains a real executable lookup for `tar`. Its
`execFileSync` call uses the fixed `-tf` operation, a separate absolute argument
for the archive just produced by the owning package, and no shell. It lists
archive members; it does not extract or execute their contents. Application or
tree data do not control the command, PATH, archive or caller. The verification
scripts are outside the normal runtime archive.

Independent review supports a narrowly scoped false-positive disposition for
this configured trust boundary. Inherited PATH can contain writable directories;
this document does not claim otherwise. The same build actor already executes
the checkout, tests and installed compiler at the same privilege. Candidate CI
code is not inherently trusted, and tagged publication still requires a trusted
runner, tag and toolchain. Re-review an untrusted caller/PATH/plugin, a new
privilege boundary, externally supplied archives or extraction. No generic
development-only exemption or Accepted disposition is authorized.

The separate compiler lookup was remediated: the active absolute Node executable
now runs the exact installed consumer TypeScript CLI, without npx lookup or
automatic-install fallback. Existing tests assert real archive, type and runtime
verification output. Independent Node 24 and author Node 22/24 runs passed all
245 tests, and all 77 normal artifact members match build and installed bytes.
