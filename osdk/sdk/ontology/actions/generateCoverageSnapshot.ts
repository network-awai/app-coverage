import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateCoverageSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetPath: {
      displayName: 'AssetPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordCount: {
      displayName: 'RecordCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    snapshotType: {
      displayName: 'SnapshotType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Produces a new JSON snapshot of current coverage data and places it in the static asset directory.
   */
  export interface Params {
    readonly assetPath: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recordCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly snapshotType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a new JSON snapshot of current coverage data and places it in the static asset directory.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateCoverageSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateCoverageSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a new JSON snapshot of current coverage data and places it in the static asset directory.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetPath
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [recordCount]
 * @param {ActionParam.PrimitiveType<"string">} snapshotType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateCoverageSnapshot extends ActionDefinition<generateCoverageSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateCoverageSnapshot';
    description: 'Produces a new JSON snapshot of current coverage data and places it in the static asset directory.';
    displayName: 'Generate Coverage Snapshot';
    modifiedEntities: {
      CoverageSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: generateCoverageSnapshot.ParamsDefinition;
    rid: 'ri.action.generate-coverage-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-coverage-snapshot';

    signatures: generateCoverageSnapshot.Signatures;
  };
  apiName: 'generateCoverageSnapshot';
  type: 'action';
  unsanitizedApiName: 'generate-coverage-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateCoverageSnapshot: generateCoverageSnapshot = {
  apiName: 'generateCoverageSnapshot',
  type: 'action',
  unsanitizedApiName: 'generate-coverage-snapshot',
  osdkMetadata: $osdkMetadata,
};
