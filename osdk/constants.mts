export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1610" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-161-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sawmillplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1610" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sawmill Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for sawmill plant operations coordination covering production-batch logging, maintenance scheduling, safety-concern flagging, and outbound lumber shipment coordination under ISIC Rev.5 1610." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sawmill-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "MaintenanceSchedule": "scheduleId",
  "SafetyConcern": "concernId",
  "LumberShipment": "shipmentId",
  "PlantEquipment": "equipmentId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "coordinate-shipment": {
    "objectType": "LumberShipment",
    "primaryKey": "shipmentId"
  },
  "approve-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "scheduleId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
