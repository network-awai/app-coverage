import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-coverage under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCoverageRate = defineObject({
  apiName: "CoverageRate",
  displayName: "Coverage Rate",
  pluralDisplayName: "Coverage Rates",
  description: "A computed code coverage metric derived from Clojure/Kotoba test suites and WASM compilation artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rateValue: dbl(),
    measuredAt: ts(),
    sourceModule: str(),
    isParityVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly binary produced from Clojure source, used for on-chain or edge computation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    sourceClojurePath: str(),
    compiledAt: ts(),
    publicationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A typed entry in the Kotoba registry that maps coverage concepts to ontology classes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    className: str(),
    roleDescription: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppView = defineObject({
  apiName: "AppView",
  displayName: "Application View",
  pluralDisplayName: "Application Views",
  description: "A Svelte-based frontend view that renders coverage dashboards and coverage UI components.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewId: str(),
    routePath: str(),
    lastDeployedAt: ts(),
    isLive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageSnapshot = defineObject({
  apiName: "CoverageSnapshot",
  displayName: "Coverage Snapshot",
  pluralDisplayName: "Coverage Snapshots",
  description: "A point-in-time JSON snapshot of coverage data served as static assets to the application view.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotType: str(),
    assetPath: str(),
    generatedAt: ts(),
    recordCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A tracked migration step in the EDN migration pipeline for transitioning coverage data between formats.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesWasmArtifact = defineLink({
  apiName: "producesWasmArtifact",
  one: {
    object: objCoverageRate,
    metadata: {
      apiName: "sourceRates",
      displayName: "sourceRates",
      pluralDisplayName: "sourceRates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistersCoverageConcept = defineLink({
  apiName: "registersCoverageConcept",
  one: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "registeredConcepts",
      displayName: "registeredConcepts",
      pluralDisplayName: "registeredConcepts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageRate,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServesSnapshot = defineLink({
  apiName: "servesSnapshot",
  one: {
    object: objAppView,
    metadata: {
      apiName: "servingViews",
      displayName: "servingViews",
      pluralDisplayName: "servingViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageSnapshot,
    metadata: {
      apiName: "servedSnapshots",
      displayName: "servedSnapshots",
      pluralDisplayName: "servedSnapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksMigration = defineLink({
  apiName: "tracksMigration",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "migrationHistory",
      displayName: "migrationHistory",
      pluralDisplayName: "migrationHistory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationRecord,
    metadata: {
      apiName: "trackedArtifacts",
      displayName: "trackedArtifacts",
      pluralDisplayName: "trackedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesWithSnapshot = defineLink({
  apiName: "validatesWithSnapshot",
  one: {
    object: objCoverageRate,
    metadata: {
      apiName: "validatedRates",
      displayName: "validatedRates",
      pluralDisplayName: "validatedRates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageSnapshot,
    metadata: {
      apiName: "validationSnapshots",
      displayName: "validationSnapshots",
      pluralDisplayName: "validationSnapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionComputeCoverageRate = defineCreateObjectAction({
  objectType: objCoverageRate,
  apiName: "compute-coverage-rate",
  displayName: "Compute Coverage Rate",
  description: "Recalculates the coverage rate for a given module by running the Clojure test suite and producing a new measurement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rateValue: reqDbl(),
    measuredAt: reqTs(),
    sourceModule: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "publish-wasm-artifact",
  displayName: "Publish WASM Artifact",
  description: "Transitions a WASM artifact from draft to published state, making it available for edge computation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    sourceClojurePath: reqStr(),
    compiledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaEntry = defineCreateObjectAction({
  objectType: objKotobaRegistryEntry,
  apiName: "register-kotoba-entry",
  displayName: "Register Kotoba Entry",
  description: "Adds a new class definition to the Kotoba registry with role and invariant metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    className: reqStr(),
    roleDescription: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppView = defineCreateObjectAction({
  objectType: objAppView,
  apiName: "deploy-app-view",
  displayName: "Deploy App View",
  description: "Triggers a deployment of the Svelte application view to the edge runtime and marks it as live.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewId: reqStr(),
    routePath: reqStr(),
    lastDeployedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageSnapshot = defineCreateObjectAction({
  objectType: objCoverageSnapshot,
  apiName: "generate-coverage-snapshot",
  displayName: "Generate Coverage Snapshot",
  description: "Produces a new JSON snapshot of current coverage data and places it in the static asset directory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotType: reqStr(),
    assetPath: reqStr(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "complete-migration",
  displayName: "Complete Migration",
  description: "Marks a migration record as completed and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
