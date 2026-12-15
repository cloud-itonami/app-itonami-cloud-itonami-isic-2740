import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSafetyTest {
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
    hasSafetyConcern: {
      displayName: 'HasSafetyConcern';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    testBenchId: {
      displayName: 'TestBenchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testDate: {
      displayName: 'TestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    testResult: {
      displayName: 'TestResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testType: {
      displayName: 'TestType';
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
   * Log a photometric or electrical-safety test result against a production batch.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSafetyConcern?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly testBenchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly testResult: ActionParam.PrimitiveType<'string'>;

    readonly testType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a photometric or electrical-safety test result against a production batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSafetyTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSafetyTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a photometric or electrical-safety test result against a production batch.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [hasSafetyConcern]
 * @param {ActionParam.PrimitiveType<"string">} [testBenchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} testDate
 * @param {ActionParam.PrimitiveType<"string">} testResult
 * @param {ActionParam.PrimitiveType<"string">} testType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSafetyTest extends ActionDefinition<recordSafetyTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSafetyTest';
    description: 'Log a photometric or electrical-safety test result against a production batch.';
    displayName: 'Record Safety Test';
    modifiedEntities: {
      SafetyTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSafetyTest.ParamsDefinition;
    rid: 'ri.action.record-safety-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-safety-test';

    signatures: recordSafetyTest.Signatures;
  };
  apiName: 'recordSafetyTest';
  type: 'action';
  unsanitizedApiName: 'record-safety-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSafetyTest: recordSafetyTest = {
  apiName: 'recordSafetyTest',
  type: 'action',
  unsanitizedApiName: 'record-safety-test',
  osdkMetadata: $osdkMetadata,
};
