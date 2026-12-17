import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A manufacturing batch of electric lighting equipment (LED lamp, luminaire, driver, downlight, or street-light fixture) tracked through the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productType: str(),
    quantity: int(),
    dielectricSafetyTestVoltage: int(),
    defectRate: dbl(),
    batchStartDate: ts(),
    batchEndDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyTestRecord = defineObject({
  apiName: "SafetyTestRecord",
  displayName: "Safety Test Record",
  pluralDisplayName: "Safety Test Records",
  description: "A record of photometric or electrical-safety testing performed on a production batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testType: str(),
    testResult: str(),
    testDate: ts(),
    testBenchId: str(),
    hasSafetyConcern: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestBenchEquipment = defineObject({
  apiName: "TestBenchEquipment",
  displayName: "Test Bench Equipment",
  pluralDisplayName: "Test Bench Equipments",
  description: "A photometric or electrical-safety test bench used in the plant for quality verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benchName: str(),
    benchType: str(),
    lastMaintenanceDate: ts(),
    nextScheduledMaintenance: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled maintenance event for assembly or test-bench equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    maintenanceType: str(),
    estimatedDurationMinutes: int(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound shipment coordination record for finished electric lighting products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationRegion: str(),
    totalUnits: int(),
    shipDate: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flag raised when a safety concern is identified during production or testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernDescription: str(),
    severityLevel: str(),
    flaggedDate: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsTestRecord = defineLink({
  apiName: "batchContainsTestRecord",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "testRecords",
      displayName: "testRecords",
      pluralDisplayName: "testRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyTestRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestRecordUsesBench = defineLink({
  apiName: "testRecordUsesBench",
  one: {
    object: objSafetyTestRecord,
    metadata: {
      apiName: "usedBenches",
      displayName: "usedBenches",
      pluralDisplayName: "usedBenches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestBenchEquipment,
    metadata: {
      apiName: "testRecord",
      displayName: "testRecord",
      pluralDisplayName: "testRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBenchHasMaintenance = defineLink({
  apiName: "benchHasMaintenance",
  one: {
    object: objTestBenchEquipment,
    metadata: {
      apiName: "maintenanceEntries",
      displayName: "maintenanceEntries",
      pluralDisplayName: "maintenanceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "parentBench",
      displayName: "parentBench",
      pluralDisplayName: "parentBench",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchLinkedToShipment = defineLink({
  apiName: "batchLinkedToShipment",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestRecordRaisedConcern = defineLink({
  apiName: "testRecordRaisedConcern",
  one: {
    object: objSafetyTestRecord,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "originatingTestRecord",
      displayName: "originatingTestRecord",
      pluralDisplayName: "originatingTestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create or update a production batch record with product type, quantity, and defect rate data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productType: reqStr(),
    quantity: reqInt(),
    dielectricSafetyTestVoltage: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyTest = defineCreateObjectAction({
  objectType: objSafetyTestRecord,
  apiName: "record-safety-test",
  displayName: "Record Safety Test",
  description: "Log a photometric or electrical-safety test result against a production batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testType: reqStr(),
    testResult: reqStr(),
    testDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleBenchMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-bench-maintenance",
  displayName: "Schedule Bench Maintenance",
  description: "Create a maintenance schedule entry for a test bench or assembly equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    maintenanceType: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a safety concern flag with severity level and description for review by the plant operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqStr(),
    flaggedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Create or update an outbound shipment order linking a production batch to a destination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationRegion: reqStr(),
    totalUnits: reqInt(),
    shipDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
