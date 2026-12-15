export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2740" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-274-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.electriclightingplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2740" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electric Lighting Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 2740 electric-lighting-equipment manufacturing plant operations, covering production batches, safety testing, equipment maintenance, defect tracking, and shipment coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/electric-lighting-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "SafetyTestRecord": "entityId",
  "TestBenchEquipment": "entityId",
  "MaintenanceSchedule": "entityId",
  "ShipmentOrder": "entityId",
  "SafetyConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "record-safety-test": {
    "objectType": "SafetyTestRecord",
    "primaryKey": "entityId"
  },
  "schedule-bench-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "dispatch-shipment": {
    "objectType": "ShipmentOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
