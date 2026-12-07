import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudMapServiceAttributeApiSchema,
  type XAmzTargetAwsCloudMapServiceAttributeApi,
} from "../models/xamz-target-aws-cloud-map-service-attribute-api.js";
import {
  xAmzTargetGetServiceAttributesSchema,
  type XAmzTargetGetServiceAttributes,
} from "../models/xamz-target-get-service-attributes.js";
import {
  xAmzTargetUpdateServiceAttributesSchema,
  type XAmzTargetUpdateServiceAttributes,
} from "../models/xamz-target-update-service-attributes.js";
import type { Servers } from "../servers.js";

export class ServiceAttribute {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Service Attributes
   *
   * @remarks
   * Deletes specific attributes associated with a service.
   *
   * @returns Success
   *
   * @throws {@link ServiceAttribute.DeleteServiceAttributesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteServiceAttributes(
    request: ServiceAttribute.DeleteServiceAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServiceAttribute.DeleteServiceAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteServiceAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCloudMapServiceAttributeApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServiceAttribute.DeleteServiceAttributesError,
      },
      options,
    );
  }

  /**
   * Get Service Attributes
   *
   * @remarks
   * Returns the attributes associated with a specified service.
   *
   * @returns Success
   *
   * @throws {@link ServiceAttribute.GetServiceAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getServiceAttributes(
    request: ServiceAttribute.GetServiceAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServiceAttribute.GetServiceAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetServiceAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetServiceAttributesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServiceAttribute.GetServiceAttributesError,
      },
      options,
    );
  }

  /**
   * Update Service Attributes
   *
   * @remarks
   * Submits a request to update a specified service to add service-level attributes.
   *
   * @returns Success
   *
   * @throws {@link ServiceAttribute.UpdateServiceAttributesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateServiceAttributes(
    request: ServiceAttribute.UpdateServiceAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServiceAttribute.UpdateServiceAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateServiceAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateServiceAttributesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServiceAttribute.UpdateServiceAttributesError,
      },
      options,
    );
  }
}

export namespace ServiceAttribute {
  export type DeleteServiceAttributesRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudMapServiceAttributeApi;
  };

  export class DeleteServiceAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServiceAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetServiceAttributesRequestParams = {
    xAmzTarget: XAmzTargetGetServiceAttributes;
  };

  export class GetServiceAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateServiceAttributesRequestParams = {
    xAmzTarget: XAmzTargetUpdateServiceAttributes;
  };

  export class UpdateServiceAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServiceAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
