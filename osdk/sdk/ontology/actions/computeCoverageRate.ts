import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeCoverageRate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isParityVerified: {
      displayName: 'IsParityVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rateValue: {
      displayName: 'RateValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceModule: {
      displayName: 'SourceModule';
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
   * Recalculates the coverage rate for a given module by running the Clojure test suite and producing a new measurement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isParityVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly rateValue: ActionParam.PrimitiveType<'double'>;

    readonly sourceModule: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the coverage rate for a given module by running the Clojure test suite and producing a new measurement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeCoverageRate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeCoverageRate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates the coverage rate for a given module by running the Clojure test suite and producing a new measurement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isParityVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"double">} rateValue
 * @param {ActionParam.PrimitiveType<"string">} sourceModule
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeCoverageRate extends ActionDefinition<computeCoverageRate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeCoverageRate';
    description: 'Recalculates the coverage rate for a given module by running the Clojure test suite and producing a new measurement.';
    displayName: 'Compute Coverage Rate';
    modifiedEntities: {
      CoverageRate: {
        created: true;
        modified: false;
      };
    };
    parameters: computeCoverageRate.ParamsDefinition;
    rid: 'ri.action.compute-coverage-rate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-coverage-rate';

    signatures: computeCoverageRate.Signatures;
  };
  apiName: 'computeCoverageRate';
  type: 'action';
  unsanitizedApiName: 'compute-coverage-rate';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeCoverageRate: computeCoverageRate = {
  apiName: 'computeCoverageRate',
  type: 'action',
  unsanitizedApiName: 'compute-coverage-rate',
  osdkMetadata: $osdkMetadata,
};
