import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateReferralPathway {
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
    externalOrgId: {
      displayName: 'ExternalOrgId';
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
    initiatedAt: {
      displayName: 'InitiatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isPublicFund: {
      displayName: 'IsPublicFund';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    referralType: {
      displayName: 'ReferralType';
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
   * Creates a counseling referral to an external licensed practitioner via the chigiri pattern.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly externalOrgId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isPublicFund: ActionParam.PrimitiveType<'boolean'>;

    readonly referralType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a counseling referral to an external licensed practitioner via the chigiri pattern.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateReferralPathway.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateReferralPathway.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a counseling referral to an external licensed practitioner via the chigiri pattern.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} externalOrgId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [initiatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} isPublicFund
 * @param {ActionParam.PrimitiveType<"string">} referralType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateReferralPathway extends ActionDefinition<initiateReferralPathway.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateReferralPathway';
    description: 'Creates a counseling referral to an external licensed practitioner via the chigiri pattern.';
    displayName: 'Initiate Referral Pathway';
    modifiedEntities: {
      ReferralPathway: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateReferralPathway.ParamsDefinition;
    rid: 'ri.action.initiate-referral-pathway';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-referral-pathway';

    signatures: initiateReferralPathway.Signatures;
  };
  apiName: 'initiateReferralPathway';
  type: 'action';
  unsanitizedApiName: 'initiate-referral-pathway';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateReferralPathway: initiateReferralPathway = {
  apiName: 'initiateReferralPathway',
  type: 'action',
  unsanitizedApiName: 'initiate-referral-pathway',
  osdkMetadata: $osdkMetadata,
};
