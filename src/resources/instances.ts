import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDiscoverInstancesSchema,
  type XAmzTargetDiscoverInstances,
} from "../models/xamz-target-discover-instances.js";
import {
  xAmzTargetGetInstanceSchema,
  type XAmzTargetGetInstance,
} from "../models/xamz-target-get-instance.js";
import {
  xAmzTargetListInstancesSchema,
  type XAmzTargetListInstances,
} from "../models/xamz-target-list-instances.js";
import {
  xAmzTargetRegisterInstanceSchema,
  type XAmzTargetRegisterInstance,
} from "../models/xamz-target-register-instance.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Instances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Instance
   *
   * @remarks
   * Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for
   * the specified instance.
   *
   * @returns Success
   *
   * @throws {@link Instances.DeregisterInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterInstance(
    request: Instances.DeregisterInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.DeregisterInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.DeregisterInstanceError,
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
   * @throws {@link Instances.DiscoverInstancesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  discoverInstances(
    request: Instances.DiscoverInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.DiscoverInstancesError> {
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
        errorFactory: Instances.DiscoverInstancesError,
      },
      options,
    );
  }

  /**
   * Get Instance
   *
   * @remarks
   * Gets information about a specified instance.
   *
   * @returns Success
   *
   * @throws {@link Instances.GetInstanceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstance(
    request: Instances.GetInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.GetInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.GetInstanceError,
      },
      options,
    );
  }

  /**
   * List Instances
   *
   * @remarks
   * Lists summary information about the instances that you registered by using a specified service.
   *
   * @returns Success
   *
   * @throws {@link Instances.ListInstancesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstances(
    request: Instances.ListInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.ListInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInstancesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.ListInstancesError,
      },
      options,
    );
  }

  /**
   * Register Instance
   *
   * @remarks
   * Creates or updates one or more records and, optionally, creates a health check based on the
   * settings in a specified service. When you submit a RegisterInstance request, the following
   * occurs: For each DNS record that you define in the service that's specified by ServiceId, a
   * record is created or updated in the hosted zone that's associated with the corresponding
   * namespace. If the service includes HealthCheckConfig, a health check is created based on the
   * settings in the health check configuration. The health check, if any, is associated with each
   * of the new or updated records. One RegisterInstance request must complete before you can submit
   * another request and specify the same service ID and instance ID. For more information, see
   * CreateService. When Cloud Map receives a DNS query for the specified DNS name, it returns the
   * applicable value: If the health check is healthy: returns all the records If the health check
   * is unhealthy: returns the applicable value for the last healthy instance If you didn't specify
   * a health check configuration: returns all the records For the current quota on the number of
   * instances that you can register using the same namespace and using the same service, s
   *
   * @returns Success
   *
   * @throws {@link Instances.RegisterInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerInstance(
    request: Instances.RegisterInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.RegisterInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRegisterInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.RegisterInstanceError,
      },
      options,
    );
  }
}

export namespace Instances {
  export type DeregisterInstanceRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class DeregisterInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterInstanceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DiscoverInstancesRequestParams = {
    xAmzTarget: XAmzTargetDiscoverInstances;
  };

  export class DiscoverInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DiscoverInstancesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceRequestParams = {
    xAmzTarget: XAmzTargetGetInstance;
  };

  export class GetInstanceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInstancesRequestParams = {
    xAmzTarget: XAmzTargetListInstances;
  };

  export class ListInstancesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInstancesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RegisterInstanceRequestParams = {
    xAmzTarget: XAmzTargetRegisterInstance;
  };

  export class RegisterInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterInstanceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
