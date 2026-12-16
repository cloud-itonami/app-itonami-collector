import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CollectorRun } from './CollectorRun.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace CollectionTarget {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastActivatedAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'runId'
    | 'targetId'
    | 'targetType'
    | 'targetValue'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly runs: $SingleLinkAccessor<CollectorRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastActivatedAt'
     */
    readonly lastActivatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetId'
     */
    readonly targetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TargetType'
     */
    readonly targetType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetValue'
     */
    readonly targetValue: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CollectionTarget, CollectionTarget.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionTarget.Props = keyof CollectionTarget.Props,
  > = $Osdk.Instance<CollectionTarget, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionTarget.Props = keyof CollectionTarget.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CollectionTarget extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CollectionTarget';
  primaryKeyApiName: 'targetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CollectionTarget.ObjectSet;
    props: CollectionTarget.Props;
    linksType: CollectionTarget.Links;
    strictProps: CollectionTarget.StrictProps;
    requiredProps: 'targetId';
    apiName: 'CollectionTarget';
    description: 'A domain, IP address, or record type designated for OSINT collection by the collector application.';
    displayName: 'Collection Target';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      runs: $ObjectMetadata.Link<CollectorRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'targetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastActivatedAt'
       */
      lastActivatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetId'
       */
      targetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetType'
       */
      targetType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetValue'
       */
      targetValue: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CollectionTarget';
    status: 'ACTIVE';
    titleProperty: 'targetId';
    type: 'object';
    visibility: undefined;
  };
}

export const CollectionTarget = {
  type: 'object',
  apiName: 'CollectionTarget',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'targetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CollectionTarget',
  },
} satisfies CollectionTarget & { internalDoNotUseMetadata: { rid: string } } as CollectionTarget;
