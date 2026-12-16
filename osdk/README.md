<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-coverage — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-coverage-v1`
- **Display Name**: App Coverage Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `networkAwaiAppCoverageToRepositoryAnchor` -> `gov.RepositoryAnchor`, `networkAwaiAppCoverageToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CoverageRate` (PK: `entityId`) — Computed code coverage rate for a given test suite or BPMN flow, derived from aiueos/coverage-rate.edn and coverage_rate.cljk.
- `WasmArtifact` (PK: `entityId`) — A compiled WebAssembly binary produced from aiueos/coverage_rate.cljk, tracked with provenance and publication metadata.
- `KotobaRegistryEntry` (PK: `entityId`) — A registered Kotoba S-form concept entry in the kotoba/src/registry.ts system, used for domain-governed artifact validation.
- `MigrationRecord` (PK: `entityId`) — Tracks the state of a migration step from the legacy system to the OSDK-governed ontology, per MIGRATION-TODO.md and migration.edn.
- `AppView` (PK: `entityId`) — A deployed application view (appview/coverage-ui-c0v3r4g3) that surfaces coverage data via Svelte and Wrangler.
- `CoverageSnapshot` (PK: `entityId`) — An immutable point-in-time snapshot of coverage data, stored as latest.json in the app view static assets.
