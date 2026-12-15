import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateMeltingFurnace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chargeComposition: {
      displayName: 'ChargeComposition';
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
    furnaceCode: {
      displayName: 'FurnaceCode';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibration: {
      displayName: 'LastCalibration';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    meltTemperatureCelsius: {
      displayName: 'MeltTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    targetTemperatureCelsius: {
      displayName: 'TargetTemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Updates the lastCalibration timestamp and resets the thermocouple offset for the specified furnace.
   */
  export interface Params {
    readonly chargeComposition: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly furnaceCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibration?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly meltTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly targetTemperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the lastCalibration timestamp and resets the thermocouple offset for the specified furnace.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateMeltingFurnace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateMeltingFurnace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the lastCalibration timestamp and resets the thermocouple offset for the specified furnace.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chargeComposition
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} furnaceCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibration]
 * @param {ActionParam.PrimitiveType<"double">} meltTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"double">} [targetTemperatureCelsius]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateMeltingFurnace extends ActionDefinition<calibrateMeltingFurnace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateMeltingFurnace';
    description: 'Updates the lastCalibration timestamp and resets the thermocouple offset for the specified furnace.';
    displayName: 'Calibrate Melting Furnace';
    modifiedEntities: {
      MeltingFurnace: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateMeltingFurnace.ParamsDefinition;
    rid: 'ri.action.calibrate-melting-furnace';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-melting-furnace';

    signatures: calibrateMeltingFurnace.Signatures;
  };
  apiName: 'calibrateMeltingFurnace';
  type: 'action';
  unsanitizedApiName: 'calibrate-melting-furnace';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateMeltingFurnace: calibrateMeltingFurnace = {
  apiName: 'calibrateMeltingFurnace',
  type: 'action',
  unsanitizedApiName: 'calibrate-melting-furnace',
  osdkMetadata: $osdkMetadata,
};
