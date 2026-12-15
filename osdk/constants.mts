export const REPO_FULL_NAME = "network-awai/app-coverage" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-coverage-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.networkawaiappcoverage" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppCoverage" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Coverage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking code coverage rates across AIUEOS WASM modules, Kotoba registry entries, and Svelte application views within the network-awai ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/network-awai-app-coverage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CoverageRate": "entityId",
  "WasmArtifact": "entityId",
  "KotobaRegistryEntry": "entityId",
  "AppView": "entityId",
  "CoverageSnapshot": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compute-coverage-rate": {
    "objectType": "CoverageRate",
    "primaryKey": "entityId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "register-kotoba-entry": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "deploy-app-view": {
    "objectType": "AppView",
    "primaryKey": "entityId"
  },
  "generate-coverage-snapshot": {
    "objectType": "CoverageSnapshot",
    "primaryKey": "entityId"
  },
  "complete-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
