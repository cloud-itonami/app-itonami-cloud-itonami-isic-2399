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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2399 under ADR-2608130100 and ADR-0093.",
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

export const objMeltingFurnace = defineObject({
  apiName: "MeltingFurnace",
  displayName: "Melting Furnace",
  pluralDisplayName: "Melting Furnaces",
  description: "A raw-material melting furnace in a mineral wool production line, tracking charge composition, temperature profile, and melt quality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    furnaceCode: str(),
    chargeComposition: str(),
    meltTemperatureCelsius: dbl(),
    targetTemperatureCelsius: dbl(),
    isOperational: bool(),
    lastCalibration: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFiberizingLine = defineObject({
  apiName: "FiberizingLine",
  displayName: "Fiberizing Line",
  pluralDisplayName: "Fiberizing Lines",
  description: "A fiberizing station that converts molten mineral charge into wool fibers via centrifugal or rotary atomization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineCode: str(),
    atomizerRpm: int(),
    fiberLengthMm: dbl(),
    isOperational: bool(),
    lastMaintenance: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBinderApplicationStation = defineObject({
  apiName: "BinderApplicationStation",
  displayName: "Binder Application Station",
  pluralDisplayName: "Binder Application Stations",
  description: "A station where resin binder is applied to mineral wool fibers to hold them in shape.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    binderType: str(),
    binderRatioPercent: dbl(),
    isOperational: bool(),
    lastCalibration: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCuringOven = defineObject({
  apiName: "CuringOven",
  displayName: "Curing Oven",
  pluralDisplayName: "Curing Ovens",
  description: "A curing oven that thermally cures binder-impregnated wool mats into rigid or semi-rigid insulation panels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ovenCode: str(),
    cureTemperatureCelsius: dbl(),
    cureDurationSeconds: int(),
    isOperational: bool(),
    lastCalibration: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single production batch tracking raw material input through all process stages to finished insulation product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    productSku: str(),
    quantityKg: dbl(),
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

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record of a governance decision or operational event in the plant operations ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    actorId: str(),
    decisionSummary: str(),
    isImmutable: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMeltingFurnaceFeedsFiberizingLine = defineLink({
  apiName: "meltingFurnaceFeedsFiberizingLine",
  one: {
    object: objMeltingFurnace,
    metadata: {
      apiName: "downstreamLines",
      displayName: "downstreamLines",
      pluralDisplayName: "downstreamLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFiberizingLine,
    metadata: {
      apiName: "sourceFurnace",
      displayName: "sourceFurnace",
      pluralDisplayName: "sourceFurnace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFiberizingLineFeedsBinderStation = defineLink({
  apiName: "fiberizingLineFeedsBinderStation",
  one: {
    object: objFiberizingLine,
    metadata: {
      apiName: "downstreamStations",
      displayName: "downstreamStations",
      pluralDisplayName: "downstreamStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBinderApplicationStation,
    metadata: {
      apiName: "sourceLine",
      displayName: "sourceLine",
      pluralDisplayName: "sourceLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBinderStationFeedsCuringOven = defineLink({
  apiName: "binderStationFeedsCuringOven",
  one: {
    object: objBinderApplicationStation,
    metadata: {
      apiName: "downstreamOvens",
      displayName: "downstreamOvens",
      pluralDisplayName: "downstreamOvens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCuringOven,
    metadata: {
      apiName: "sourceStation",
      displayName: "sourceStation",
      pluralDisplayName: "sourceStation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionBatchTraversesMeltingFurnace = defineLink({
  apiName: "productionBatchTraversesMeltingFurnace",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "furnaceRecords",
      displayName: "furnaceRecords",
      pluralDisplayName: "furnaceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeltingFurnace,
    metadata: {
      apiName: "batchRecord",
      displayName: "batchRecord",
      pluralDisplayName: "batchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntryReferencesProductionBatch = defineLink({
  apiName: "auditLedgerEntryReferencesProductionBatch",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencedBatches",
      displayName: "referencedBatches",
      pluralDisplayName: "referencedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionBatchStart = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch-start",
  displayName: "Log Production Batch Start",
  description: "Records the start of a new production batch, setting status to in-progress and capturing the startedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    productSku: reqStr(),
    quantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "complete-production-batch",
  displayName: "Complete Production Batch",
  description: "Marks a production batch as completed, records the completedAt timestamp, and triggers an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    productSku: reqStr(),
    quantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateMeltingFurnace = defineCreateObjectAction({
  objectType: objMeltingFurnace,
  apiName: "calibrate-melting-furnace",
  displayName: "Calibrate Melting Furnace",
  description: "Updates the lastCalibration timestamp and resets the thermocouple offset for the specified furnace.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    furnaceCode: reqStr(),
    chargeComposition: reqStr(),
    meltTemperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the audit ledger recording a governance decision or operational event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    actorId: reqStr(),
    decisionSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "reject-production-batch",
  displayName: "Reject Production Batch",
  description: "Sets batch status to rejected and creates an audit ledger entry documenting the rejection reason.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    productSku: reqStr(),
    quantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
