import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type { TestBenchEquipment } from './TestBenchEquipment.js';
import type { SafetyConcernFlag } from './SafetyConcernFlag.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SafetyTestRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasSafetyConcern'
    | 'testBenchId'
    | 'testDate'
    | 'testResult'
    | 'testType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly concernFlags: SafetyConcernFlag.ObjectSet;
    readonly parentBatch: $SingleLinkAccessor<ProductionBatch>;
    readonly usedBenches: TestBenchEquipment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasSafetyConcern'
     */
    readonly hasSafetyConcern: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestBenchId'
     */
    readonly testBenchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestDate'
     */
    readonly testDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestResult'
     */
    readonly testResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestType'
     */
    readonly testType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SafetyTestRecord, SafetyTestRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyTestRecord.Props = keyof SafetyTestRecord.Props,
  > = $Osdk.Instance<SafetyTestRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyTestRecord.Props = keyof SafetyTestRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SafetyTestRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SafetyTestRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SafetyTestRecord.ObjectSet;
    props: SafetyTestRecord.Props;
    linksType: SafetyTestRecord.Links;
    strictProps: SafetyTestRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SafetyTestRecord';
    description: 'A record of photometric or electrical-safety testing performed on a production batch.';
    displayName: 'Safety Test Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      concernFlags: $ObjectMetadata.Link<SafetyConcernFlag, true>;
      parentBatch: $ObjectMetadata.Link<ProductionBatch, false>;
      usedBenches: $ObjectMetadata.Link<TestBenchEquipment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasSafetyConcern'
       */
      hasSafetyConcern: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestBenchId'
       */
      testBenchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestDate'
       */
      testDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestResult'
       */
      testResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestType'
       */
      testType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SafetyTestRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SafetyTestRecord = {
  type: 'object',
  apiName: 'SafetyTestRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SafetyTestRecord',
  },
} satisfies SafetyTestRecord & { internalDoNotUseMetadata: { rid: string } } as SafetyTestRecord;
