import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DnsObservation } from './DnsObservation.js';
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

export namespace AtPdsRecord {
  export type PropertyKeys =
    | 'authorDid'
    | 'collectionNsid'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPublic'
    | 'observationId'
    | 'recordUri'
    | 'revision'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceObservation: $SingleLinkAccessor<DnsObservation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorDid'
     */
    readonly authorDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CollectionNsid'
     */
    readonly collectionNsid: $PropType['string'] | undefined;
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
     *   display name: 'IsPublic'
     */
    readonly isPublic: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordUri'
     */
    readonly recordUri: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Revision'
     */
    readonly revision: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AtPdsRecord, AtPdsRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AtPdsRecord.Props = keyof AtPdsRecord.Props,
  > = $Osdk.Instance<AtPdsRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AtPdsRecord.Props = keyof AtPdsRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AtPdsRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AtPdsRecord';
  primaryKeyApiName: 'recordUri';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AtPdsRecord.ObjectSet;
    props: AtPdsRecord.Props;
    linksType: AtPdsRecord.Links;
    strictProps: AtPdsRecord.StrictProps;
    requiredProps: 'recordUri';
    apiName: 'AtPdsRecord';
    description: 'An AT Protocol PDS record written by the collector, identified by collection NSID and DID.';
    displayName: 'AT PDS Record';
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
      sourceObservation: $ObjectMetadata.Link<DnsObservation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recordUri';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorDid'
       */
      authorDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectionNsid'
       */
      collectionNsid: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsPublic'
       */
      isPublic: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordUri'
       */
      recordUri: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Revision'
       */
      revision: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.AtPdsRecord';
    status: 'ACTIVE';
    titleProperty: 'recordUri';
    type: 'object';
    visibility: undefined;
  };
}

export const AtPdsRecord = {
  type: 'object',
  apiName: 'AtPdsRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordUri',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AtPdsRecord',
  },
} satisfies AtPdsRecord & { internalDoNotUseMetadata: { rid: string } } as AtPdsRecord;
