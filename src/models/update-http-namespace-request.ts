import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpNamespaceChangeSchema, type HttpNamespaceChange } from "./http-namespace-change.js";

export type UpdateHttpNamespaceRequest = {
  /** The ID or Amazon Resource Name (ARN) of the namespace that you want to update. */
  id: string;
  /**
   * A unique string that identifies the request and that allows failed UpdateHttpNamespace requests
   * to be retried without the risk of running the operation twice. UpdaterRequestId can be any
   * unique string (for example, a date/timestamp).
   */
  updaterRequestId?: string;
  namespace: HttpNamespaceChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateHttpNamespaceRequestSchema: Schema<UpdateHttpNamespaceRequest> =
  s.object<UpdateHttpNamespaceRequest>(
    {
      id: s.string(),
      updaterRequestId: s.optional(s.string()),
      namespace: httpNamespaceChangeSchema,
      _keysMap: {
        id: "Id",
        updaterRequestId: "UpdaterRequestId",
        namespace: "Namespace",
      },
    },
    { additionalProperties: s.json() },
  );
