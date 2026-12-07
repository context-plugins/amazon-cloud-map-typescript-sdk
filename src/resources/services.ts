import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudMapServicesApiSchema,
  type XAmzTargetAwsCloudMapServicesApi,
} from "../models/xamz-target-aws-cloud-map-services-api.js";
import {
  xAmzTargetDeleteServiceSchema,
  type XAmzTargetDeleteService,
} from "../models/xamz-target-delete-service.js";
import { xAmzTargetGetServiceSchema, type XAmzTargetGetService } from "../models/xamz-target-get-service.js";
import {
  xAmzTargetListServicesSchema,
  type XAmzTargetListServices,
} from "../models/xamz-target-list-services.js";
import {
  xAmzTargetUpdateServiceSchema,
  type XAmzTargetUpdateService,
} from "../models/xamz-target-update-service.js";
import type { Servers } from "../servers.js";

export class Services {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Service
   *
   * @remarks
   * Creates a service. This action defines the configuration for the following entities: For public
   * and private DNS namespaces, one of the following combinations of DNS records in Amazon Route
   * 53: A AAAA A and AAAA SRV CNAME Optionally, a health check After you create the service, you
   * can submit a RegisterInstance request, and Cloud Map uses the values in the configuration to
   * create the specified entities. For the current quota on the number of instances that you can
   * register using the same namespace and using the same service, see Cloud Map quotas in the Cloud
   * Map Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Services.CreateServiceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createService(
    request: Services.CreateServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Services.CreateServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsCloudMapServicesApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Services.CreateServiceError,
      },
      options,
    );
  }

  /**
   * Delete Service
   *
   * @remarks
   * Deletes a specified service and all associated service attributes. If the service still
   * contains one or more registered instances, the request fails.
   *
   * @returns Success
   *
   * @throws {@link Services.DeleteServiceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteService(
    request: Services.DeleteServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Services.DeleteServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteServiceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Services.DeleteServiceError,
      },
      options,
    );
  }

  /**
   * Get Service
   *
   * @remarks
   * Gets the settings for a specified service.
   *
   * @returns Success
   *
   * @throws {@link Services.GetServiceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getService(
    request: Services.GetServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Services.GetServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetServiceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Services.GetServiceError,
      },
      options,
    );
  }

  /**
   * List Services
   *
   * @remarks
   * Lists summary information for all the services that are associated with one or more namespaces.
   *
   * @returns Success
   *
   * @throws {@link Services.ListServicesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listServices(
    request: Services.ListServicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Services.ListServicesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListServices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListServicesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Services.ListServicesError,
      },
      options,
    );
  }

  /**
   * Update Service
   *
   * @remarks
   * Submits a request to perform the following operations: Update the TTL setting for existing
   * DnsRecords configurations Add, update, or delete HealthCheckConfig for a specified service You
   * can't add, update, or delete a HealthCheckCustomConfig configuration. For public and private
   * DNS namespaces, note the following: If you omit any existing DnsRecords or HealthCheckConfig
   * configurations from an UpdateService request, the configurations are deleted from the service.
   * If you omit an existing HealthCheckCustomConfig configuration from an UpdateService request,
   * the configuration isn't deleted from the service. You can't call UpdateService and update
   * settings in the following scenarios: When the service is associated with an HTTP namespace When
   * the service is associated with a shared namespace and contains instances that were registered
   * by Amazon Web Services accounts other than the account making the UpdateService call When you
   * update settings for a service, Cloud Map also updates the corresponding settings in all the
   * records and health checks that were created by using the specified service.
   *
   * @returns Success
   *
   * @throws {@link Services.UpdateServiceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateService(
    request: Services.UpdateServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Services.UpdateServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateServiceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Services.UpdateServiceError,
      },
      options,
    );
  }
}

export namespace Services {
  export type CreateServiceRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudMapServicesApi;
  };

  export class CreateServiceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateServiceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteServiceRequestParams = {
    xAmzTarget: XAmzTargetDeleteService;
  };

  export class DeleteServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServiceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetServiceRequestParams = {
    xAmzTarget: XAmzTargetGetService;
  };

  export class GetServiceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListServicesRequestParams = {
    xAmzTarget: XAmzTargetListServices;
  };

  export class ListServicesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListServicesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateServiceRequestParams = {
    xAmzTarget: XAmzTargetUpdateService;
  };

  export class UpdateServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServiceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
