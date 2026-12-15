import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approved: {
      displayName: 'Approved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    equipmentType: {
      displayName: 'EquipmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedDurationHours: {
      displayName: 'EstimatedDurationHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleId: {
      displayName: 'ScheduleId';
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
   * Operator approval of a proposed maintenance schedule, transitioning it from proposed to approved state.
   */
  export interface Params {
    readonly approved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationHours: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Operator approval of a proposed maintenance schedule, transitioning it from proposed to approved state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Operator approval of a proposed maintenance schedule, transitioning it from proposed to approved state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approved]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [equipmentId]
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationHours
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveMaintenance extends ActionDefinition<approveMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveMaintenance';
    description: 'Operator approval of a proposed maintenance schedule, transitioning it from proposed to approved state.';
    displayName: 'Approve Maintenance';
    modifiedEntities: {
      MaintenanceSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: approveMaintenance.ParamsDefinition;
    rid: 'ri.action.approve-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-maintenance';

    signatures: approveMaintenance.Signatures;
  };
  apiName: 'approveMaintenance';
  type: 'action';
  unsanitizedApiName: 'approve-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveMaintenance: approveMaintenance = {
  apiName: 'approveMaintenance',
  type: 'action',
  unsanitizedApiName: 'approve-maintenance',
  osdkMetadata: $osdkMetadata,
};
