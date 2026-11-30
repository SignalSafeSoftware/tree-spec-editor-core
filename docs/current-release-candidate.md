# Release: @signalsafe/tree-spec-editor-core 0.2.6

This maintenance release candidate is prepared through the repository's normal protected-branch and hosted release workflow. The framework-free editor model retains its existing exports and TreeSpec 0.4.x dependency boundary. Hosts continue to own persistence, authorization and presentation.

The declarations preserve explicit clearing of optional editor hints. `patchEditorHints` also declares the concrete `render_hints` record that its implementation always returns, including after clearing the last appearance hint. These declaration refinements leave all runtime JavaScript unchanged from the prior 0.2.6 candidate. No React, host code or compatibility aliases were introduced.

Qualification used Node 24.16.0 and TypeScript 7.0.2: strict source and clear-last-hint regression compilation with library checking enabled, 227 passing package tests with the existing 100% coverage gates, and normal packed runtime/declaration consumers. DeliveryPlus and learning-react use the same candidate in their coordinated local package cohort. Publication is established only by the hosted release workflow and registry archive verification; the review cohort records the local candidate identities.

## Trusted publishing

The existing GitHub Actions OIDC publisher and protected-branch checks remain unchanged. See [RELEASING.md](../RELEASING.md) for authentication, designated publisher and token retirement requirements. Version 0.2.5 introduced that publishing migration without changing runtime exports.

## Historical release candidate 0.2.4


The published baseline is 0.2.3. Update normal registry dependencies and frozen locks to the verified TreeSpec 0.4.5 maintenance line while preserving domain-neutral authoring helpers. Existing public exports and runtime behavior remain compatible. The source was reconciled with current remote refactors and additional regression tests while preserving original uncommitted work separately.

The coordinated normal-registry dependency sequence is TreeSpec 0.4.5, editor-core 0.2.4, editor-react 0.3.4, then the deliberately breaking editor-shell 0.5.0 export rename. Theme 0.3.8 is CSS-only and compatible. This package does not add an application domain, storage or provider boundary; hosts retain authorization, persistence and custom field controls.

Run strict types, full package tests with their existing enforced coverage thresholds and actual packed-consumer checks. React graph documentation images must be regenerated and pass their source fingerprint gate after dependency or metadata changes. Existing hosted checks, Sonar and exact archive/version tags remain release requirements. Candidate metadata alone is not publication or host-adoption evidence.
