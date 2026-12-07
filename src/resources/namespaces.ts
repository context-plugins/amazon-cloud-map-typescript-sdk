import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudMapNamespacesApiSchema,
  type XAmzTargetAwsCloudMapNamespacesApi,
} from "../models/xamz-target-aws-cloud-map-namespaces-api.js";
import {
  xAmzTargetGetNamespaceSchema,
  type XAmzTargetGetNamespace,
} from "../models/xamz-target-get-namespace.js";
import {
  xAmzTargetListNamespacesSchema,
  type XAmzTargetListNamespaces,
} from "../models/xamz-target-list-namespaces.js";
import type { Servers } from "../servers.js";

export class Namespaces {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Namespace
   *
   * @remarks
   * Deletes a namespace from the current account. If the namespace still contains one or more
   * services, the request fails.
   *
   * @returns Success
   *
   * @throws {@link Namespaces.DeleteNamespaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNamespace(
    request: Namespaces.DeleteNamespaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Namespaces.DeleteNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteNamespace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCloudMapNamespacesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Namespaces.DeleteNamespaceError,
      },
      options,
    );
  }

  /**
   * Get Namespace
   *
   * @remarks
   * Gets information about a namespace.
   *
   * @returns Success
   *
   * @throws {@link Namespaces.GetNamespaceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNamespace(
    request: Namespaces.GetNamespaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Namespaces.GetNamespaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetNamespace"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetNamespaceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Namespaces.GetNamespaceError,
      },
      options,
    );
  }

  /**
   * List Namespaces
   *
   * @remarks
   * Lists summary information about the namespaces that were created by the current Amazon Web
   * Services account and shared with the current Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Namespaces.ListNamespacesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudMapError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNamespaces(
    request: Namespaces.ListNamespacesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Namespaces.ListNamespacesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListNamespaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListNamespacesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Namespaces.ListNamespacesError,
      },
      options,
    );
  }
}

export namespace Namespaces {
  export type DeleteNamespaceRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudMapNamespacesApi;
  };

  export class DeleteNamespaceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNamespaceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetNamespaceRequestParams = {
    xAmzTarget: XAmzTargetGetNamespace;
  };

  export class GetNamespaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetNamespaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListNamespacesRequestParams = {
    xAmzTarget: XAmzTargetListNamespaces;
  };

  export class ListNamespacesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListNamespacesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
