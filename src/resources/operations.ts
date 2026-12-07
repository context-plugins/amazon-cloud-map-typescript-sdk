import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateHttpNamespaceSchema,
  type XAmzTargetCreateHttpNamespace,
} from "../models/xamz-target-create-http-namespace.js";
import {
  xAmzTargetCreatePrivateDnsNamespaceSchema,
  type XAmzTargetCreatePrivateDnsNamespace,
} from "../models/xamz-target-create-private-dns-namespace.js";
import {
  xAmzTargetCreatePublicDnsNamespaceSchema,
  type XAmzTargetCreatePublicDnsNamespace,
} from "../models/xamz-target-create-public-dns-namespace.js";
import {
  xAmzTargetDiscoverInstancesRevisionSchema,
  type XAmzTargetDiscoverInstancesRevision,
} from "../models/xamz-target-discover-instances-revision.js";
import {
  xAmzTargetDiscoverInstancesSchema,
  type XAmzTargetDiscoverInstances,
} from "../models/xamz-target-discover-instances.js";
import {
  xAmzTargetGetInstancesHealthStatusSchema,
  type XAmzTargetGetInstancesHealthStatus,
} from "../models/xamz-target-get-instances-health-status.js";
import {
  xAmzTargetGetOperationSchema,
  type XAmzTargetGetOperation,
} from "../models/xamz-target-get-operation.js";
import {
  xAmzTargetListOperationsSchema,
  type XAmzTargetListOperations,
} from "../models/xamz-target-list-operations.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateHttpNamespaceSchema,
  type XAmzTargetUpdateHttpNamespace,
} from "../models/xamz-target-update-http-namespace.js";
import {
  xAmzTargetUpdateInstanceCustomHealthStatusSchema,
  type XAmzTargetUpdateInstanceCustomHealthStatus,
} from "../models/xamz-target-update-instance-custom-health-status.js";
import {
  xAmzTargetUpdatePrivateDnsNamespaceSchema,
  type XAmzTargetUpdatePrivateDnsNamespace,
} from "../models/xamz-target-update-private-dns-namespace.js";
import {
  xAmzTargetUpdatePublicDnsNamespaceSchema,
  type XAmzTargetUpdatePublicDnsNamespace,
} from "../models/xamz-target-update-public-dns-namespace.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Http Namespace
   *
   * @remarks
   * Creates an HTTP namespace. Service instances registered using an HTTP namespace can be
   * discovered using a DiscoverInstances request but can't be discovered using DNS. For the current
   * quota on the number of namespaces that you can create using the same Amazon Web Services
   * account, see Cloud Map quotas in the Cloud Map Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateHttpNamespaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createHttpNamespace(
    request: Operations.CreateHttpNamespaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateHttpNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateHttpNamespace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateHttpNamespaceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateHttpNamespaceError,
      },
      options,
    );
  }

  /**
   * Create Private Dns Namespace
   *
   * @remarks
   * Creates a private namespace based on DNS, which is visible only inside a specified Amazon VPC.
   * The namespace defines your service naming scheme. For example, if you name your namespace
   * example.com and name your service backend, the resulting DNS name for the service is
   * backend.example.com. Service instances that are registered using a private DNS namespace can be
   * discovered using either a DiscoverInstances request or using DNS. For the current quota on the
   * number of namespaces that you can create using the same Amazon Web Services account, see Cloud
   * Map quotas in the Cloud Map Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePrivateDnsNamespaceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPrivateDnsNamespace(
    request: Operations.CreatePrivateDnsNamespaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreatePrivateDnsNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePrivateDnsNamespace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreatePrivateDnsNamespaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreatePrivateDnsNamespaceError,
      },
      options,
    );
  }

  /**
   * Create Public Dns Namespace
   *
   * @remarks
   * Creates a public namespace based on DNS, which is visible on the internet. The namespace
   * defines your service naming scheme. For example, if you name your namespace example.com and
   * name your service backend, the resulting DNS name for the service is backend.example.com. You
   * can discover instances that were registered with a public DNS namespace by using either a
   * DiscoverInstances request or using DNS. For the current quota on the number of namespaces that
   * you can create using the same Amazon Web Services account, see Cloud Map quotas in the Cloud
   * Map Developer Guide. The CreatePublicDnsNamespace API operation is not supported in the Amazon
   * Web Services GovCloud (US) Regions.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePublicDnsNamespaceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPublicDnsNamespace(
    request: Operations.CreatePublicDnsNamespaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreatePublicDnsNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePublicDnsNamespace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreatePublicDnsNamespaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreatePublicDnsNamespaceError,
      },
      options,
    );
  }

  /**
   * Discover Instances
   *
   * @remarks
   * Discovers registered instances for a specified namespace and service. You can use
   * DiscoverInstances to discover instances for any type of namespace. DiscoverInstances returns a
   * randomized list of instances allowing customers to distribute traffic evenly across instances.
   * For public and private DNS namespaces, you can also use DNS queries to discover instances.
   *
   * @returns Success
   *
   * @throws {@link Operations.DiscoverInstances2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  discoverInstances2(
    request: Operations.DiscoverInstances2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DiscoverInstances2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DiscoverInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDiscoverInstancesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DiscoverInstances2Error,
      },
      options,
    );
  }

  /**
   * Discover Instances Revision
   *
   * @remarks
   * Discovers the increasing revision associated with an instance.
   *
   * @returns Success
   *
   * @throws {@link Operations.DiscoverInstancesRevisionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  discoverInstancesRevision(
    request: Operations.DiscoverInstancesRevisionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DiscoverInstancesRevisionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DiscoverInstancesRevision"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDiscoverInstancesRevisionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DiscoverInstancesRevisionError,
      },
      options,
    );
  }

  /**
   * Get Instances Health Status
   *
   * @remarks
   * Gets the current health status (Healthy, Unhealthy, or Unknown) of one or more instances that
   * are associated with a specified service. There's a brief delay between when you register an
   * instance and when the health status for the instance is available.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetInstancesHealthStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstancesHealthStatus(
    request: Operations.GetInstancesHealthStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetInstancesHealthStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstancesHealthStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetInstancesHealthStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetInstancesHealthStatusError,
      },
      options,
    );
  }

  /**
   * Get Operation
   *
   * @remarks
   * Gets information about any operation that returns an operation ID in the response, such as a
   * CreateHttpNamespace request. To get a list of operations that match specified criteria, see
   * ListOperations.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOperationError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOperation(
    request: Operations.GetOperationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOperation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetOperationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetOperationError,
      },
      options,
    );
  }

  /**
   * List Operations
   *
   * @remarks
   * Lists operations that match the criteria that you specify.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListOperationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOperations(
    request: Operations.ListOperationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListOperations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListOperationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListOperationsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists tags for the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds one or more tags to the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Http Namespace
   *
   * @remarks
   * Updates an HTTP namespace.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateHttpNamespaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateHttpNamespace(
    request: Operations.UpdateHttpNamespaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateHttpNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateHttpNamespace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateHttpNamespaceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateHttpNamespaceError,
      },
      options,
    );
  }

  /**
   * Update Instance Custom Health Status
   *
   * @remarks
   * Submits a request to change the health status of a custom health check to healthy or unhealthy.
   * You can use UpdateInstanceCustomHealthStatus to change the status only for custom health
   * checks, which you define using HealthCheckCustomConfig when you create a service. You can't use
   * it to change the status for Route 53 health checks, which you define using HealthCheckConfig.
   * For more information, see HealthCheckCustomConfig.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateInstanceCustomHealthStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateInstanceCustomHealthStatus(
    request: Operations.UpdateInstanceCustomHealthStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateInstanceCustomHealthStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateInstanceCustomHealthStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateInstanceCustomHealthStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateInstanceCustomHealthStatusError,
      },
      options,
    );
  }

  /**
   * Update Private Dns Namespace
   *
   * @remarks
   * Updates a private DNS namespace.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePrivateDnsNamespaceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePrivateDnsNamespace(
    request: Operations.UpdatePrivateDnsNamespaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdatePrivateDnsNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePrivateDnsNamespace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdatePrivateDnsNamespaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdatePrivateDnsNamespaceError,
      },
      options,
    );
  }

  /**
   * Update Public Dns Namespace
   *
   * @remarks
   * Updates a public DNS namespace.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePublicDnsNamespaceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePublicDnsNamespace(
    request: Operations.UpdatePublicDnsNamespaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdatePublicDnsNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePublicDnsNamespace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdatePublicDnsNamespaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdatePublicDnsNamespaceError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreateHttpNamespaceRequestParams = {
    xAmzTarget: XAmzTargetCreateHttpNamespace;
  };

  export class CreateHttpNamespaceError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateHttpNamespaceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreatePrivateDnsNamespaceRequestParams = {
    xAmzTarget: XAmzTargetCreatePrivateDnsNamespace;
  };

  export class CreatePrivateDnsNamespaceError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePrivateDnsNamespaceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreatePublicDnsNamespaceRequestParams = {
    xAmzTarget: XAmzTargetCreatePublicDnsNamespace;
  };

  export class CreatePublicDnsNamespaceError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePublicDnsNamespaceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DiscoverInstances2Request = {
    xAmzTarget: XAmzTargetDiscoverInstances;
  };

  export class DiscoverInstances2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DiscoverInstances2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DiscoverInstancesRevisionRequestParams = {
    xAmzTarget: XAmzTargetDiscoverInstancesRevision;
  };

  export class DiscoverInstancesRevisionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DiscoverInstancesRevisionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetInstancesHealthStatusRequestParams = {
    xAmzTarget: XAmzTargetGetInstancesHealthStatus;
  };

  export class GetInstancesHealthStatusError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetInstancesHealthStatusError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetOperationRequestParams = {
    xAmzTarget: XAmzTargetGetOperation;
  };

  export class GetOperationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetOperationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListOperationsRequestParams = {
    xAmzTarget: XAmzTargetListOperations;
  };

  export class ListOperationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListOperationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateHttpNamespaceRequestParams = {
    xAmzTarget: XAmzTargetUpdateHttpNamespace;
  };

  export class UpdateHttpNamespaceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateHttpNamespaceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateInstanceCustomHealthStatusRequestParams = {
    xAmzTarget: XAmzTargetUpdateInstanceCustomHealthStatus;
  };

  export class UpdateInstanceCustomHealthStatusError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInstanceCustomHealthStatusError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePrivateDnsNamespaceRequestParams = {
    xAmzTarget: XAmzTargetUpdatePrivateDnsNamespace;
  };

  export class UpdatePrivateDnsNamespaceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePrivateDnsNamespaceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePublicDnsNamespaceRequestParams = {
    xAmzTarget: XAmzTargetUpdatePublicDnsNamespace;
  };

  export class UpdatePublicDnsNamespaceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePublicDnsNamespaceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
