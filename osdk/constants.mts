export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2399" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-239-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mineralwoolplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2399" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mineral Wool Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "An autonomous ontology for ISIC Rev.5 2399 (other non-metallic mineral products n.e.c.) governing mineral wool insulation plant operations through an advisor-governor architecture with append-only aud" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mineral-wool-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MeltingFurnace": "entityId",
  "FiberizingLine": "entityId",
  "BinderApplicationStation": "entityId",
  "CuringOven": "entityId",
  "ProductionBatch": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch-start": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "complete-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "calibrate-melting-furnace": {
    "objectType": "MeltingFurnace",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "reject-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
