import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCoverageRate = defineObject({
  apiName: "CoverageRate",
  displayName: "Coverage Rate",
  pluralDisplayName: "Coverage Rates",
  description: "Computed code coverage rate for a given test suite or BPMN flow, derived from aiueos/coverage-rate.edn and coverage_rate.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    rateValue: dbl(),
    isParityVerified: bool(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly binary produced from aiueos/coverage_rate.cljk, tracked with provenance and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    sha256Digest: str(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A registered Kotoba S-form concept entry in the kotoba/src/registry.ts system, used for domain-governed artifact validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptName: str(),
    roleDescription: str(),
    invariantText: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Tracks the state of a migration step from the legacy system to the OSDK-governed ontology, per MIGRATION-TODO.md and migration.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationStep: str(),
    isCompleted: bool(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppView = defineObject({
  apiName: "AppView",
  displayName: "App View",
  pluralDisplayName: "App Views",
  description: "A deployed application view (appview/coverage-ui-c0v3r4g3) that surfaces coverage data via Svelte and Wrangler.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewId: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    wranglerDomain: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageSnapshot = defineObject({
  apiName: "CoverageSnapshot",
  displayName: "Coverage Snapshot",
  pluralDisplayName: "Coverage Snapshots",
  description: "An immutable point-in-time snapshot of coverage data, stored as latest.json in the app view static assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotPath: str(),
    snapshotRate: dbl(),
    capturedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesWasmArtifact = defineLink({
  apiName: "producesWasmArtifact",
  one: {
    object: objCoverageRate,
    metadata: {
      apiName: "sourceCoverageRate",
      displayName: "sourceCoverageRate",
      pluralDisplayName: "sourceCoverageRate",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "derivedArtifacts",
      displayName: "derivedArtifacts",
      pluralDisplayName: "derivedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistersKotobaEntry = defineLink({
  apiName: "registersKotobaEntry",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "registeredEntries",
      displayName: "registeredEntries",
      pluralDisplayName: "registeredEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploysToAppView = defineLink({
  apiName: "deploysToAppView",
  one: {
    object: objCoverageSnapshot,
    metadata: {
      apiName: "sourceSnapshot",
      displayName: "sourceSnapshot",
      pluralDisplayName: "sourceSnapshot",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppView,
    metadata: {
      apiName: "deployedViews",
      displayName: "deployedViews",
      pluralDisplayName: "deployedViews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksMigration = defineLink({
  apiName: "tracksMigration",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppView,
    metadata: {
      apiName: "affectedViews",
      displayName: "affectedViews",
      pluralDisplayName: "affectedViews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesWithEntry = defineLink({
  apiName: "validatesWithEntry",
  one: {
    object: objCoverageRate,
    metadata: {
      apiName: "sourceRate",
      displayName: "sourceRate",
      pluralDisplayName: "sourceRate",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "validationEntries",
      displayName: "validationEntries",
      pluralDisplayName: "validationEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "networkAwaiAppCoverageToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "networkAwaiAppCoverageGovernedRecords",
      displayName: "networkAwaiAppCoverageGovernedRecords",
      pluralDisplayName: "networkAwaiAppCoverageGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageRate,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "networkAwaiAppCoverageToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "networkAwaiAppCoverageDomainItems",
      displayName: "networkAwaiAppCoverageDomainItems",
      pluralDisplayName: "networkAwaiAppCoverageDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageRate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionComputeCoverageRate = defineCreateObjectAction({
  objectType: objCoverageRate,
  apiName: "compute-coverage-rate",
  displayName: "Compute Coverage Rate",
  description: "Invokes the aiueos/coverage_rate.cljk WASM module to compute a new coverage rate and creates a CoverageRate object.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    rateValue: reqDbl(),
    isParityVerified: reqBool(),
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
  description: "Publishes a compiled WASM artifact with provenance metadata and marks it as published.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    sha256Digest: reqStr(),
    isPublished: reqBool(),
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
  description: "Registers a new Kotoba S-form concept in the registry with role and invariant constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptName: reqStr(),
    roleDescription: reqStr(),
    invariantText: reqStr(),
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
  description: "Marks a migration step as completed and records the validation digest for VALIDATE_AND_EXECUTE admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationStep: reqStr(),
    isCompleted: reqBool(),
    completedAt: reqTs(),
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
  description: "Triggers deployment of the coverage UI app view via Wrangler and updates deployment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewId: reqStr(),
    isDeployed: reqBool(),
    deployedAt: reqTs(),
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
  description: "Captures the current coverage rate into an immutable snapshot stored as latest.json.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotPath: reqStr(),
    snapshotRate: reqDbl(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
