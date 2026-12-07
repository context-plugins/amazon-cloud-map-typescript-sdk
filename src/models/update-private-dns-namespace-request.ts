import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privateDnsNamespaceChangeSchema,
  type PrivateDnsNamespaceChange,
} from "./private-dns-namespace-change.js";

export type UpdatePrivateDnsNamespaceRequest = {
  /** The ID or Amazon Resource Name (ARN) of the namespace that you want to update. */
  id: string;
  /**
   * A unique string that identifies the request and that allows failed UpdatePrivateDnsNamespace
   * requests to be retried without the risk of running the operation twice. UpdaterRequestId can be
   * any unique string (for example, a date/timestamp).
   */
  updaterRequestId?: string;
  namespace: PrivateDnsNamespaceChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePrivateDnsNamespaceRequestSchema: Schema<UpdatePrivateDnsNamespaceRequest> =
  s.object<UpdatePrivateDnsNamespaceRequest>(
    {
      id: s.string(),
      updaterRequestId: s.optional(s.string()),
      namespace: privateDnsNamespaceChangeSchema,
      _keysMap: {
        id: "Id",
        updaterRequestId: "UpdaterRequestId",
        namespace: "Namespace",
      },
    },
    { additionalProperties: s.json() },
  );
