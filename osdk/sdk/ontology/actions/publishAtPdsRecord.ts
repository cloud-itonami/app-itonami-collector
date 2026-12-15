import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAtPdsRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorDid: {
      displayName: 'AuthorDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    collectionNsid: {
      displayName: 'CollectionNsid';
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
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordUri: {
      displayName: 'RecordUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revision: {
      displayName: 'Revision';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Writes a collector observation as an AT Protocol PDS record.
   */
  export interface Params {
    readonly authorDid: ActionParam.PrimitiveType<'string'>;

    readonly collectionNsid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordUri: ActionParam.PrimitiveType<'string'>;

    readonly revision: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Writes a collector observation as an AT Protocol PDS record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAtPdsRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAtPdsRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Writes a collector observation as an AT Protocol PDS record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorDid
 * @param {ActionParam.PrimitiveType<"string">} collectionNsid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublic]
 * @param {ActionParam.PrimitiveType<"string">} [observationId]
 * @param {ActionParam.PrimitiveType<"string">} recordUri
 * @param {ActionParam.PrimitiveType<"integer">} revision
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishAtPdsRecord extends ActionDefinition<publishAtPdsRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAtPdsRecord';
    description: 'Writes a collector observation as an AT Protocol PDS record.';
    displayName: 'Publish AT PDS Record';
    modifiedEntities: {
      AtPdsRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAtPdsRecord.ParamsDefinition;
    rid: 'ri.action.publish-at-pds-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-at-pds-record';

    signatures: publishAtPdsRecord.Signatures;
  };
  apiName: 'publishAtPdsRecord';
  type: 'action';
  unsanitizedApiName: 'publish-at-pds-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAtPdsRecord: publishAtPdsRecord = {
  apiName: 'publishAtPdsRecord',
  type: 'action',
  unsanitizedApiName: 'publish-at-pds-record',
  osdkMetadata: $osdkMetadata,
};
