import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicDnsNamespaceChangeSchema,
  type PublicDnsNamespaceChange,
} from "./public-dns-namespace-change.js";

export type UpdatePublicDnsNamespaceRequest = {
  /** The ID or Amazon Resource Name (ARN) of the namespace being updated. */
  id: string;
  /**
   * A unique string that identifies the request and that allows failed UpdatePublicDnsNamespace
   * requests to be retried without the risk of running the operation twice. UpdaterRequestId can be
   * any unique string (for example, a date/timestamp).
   */
  updaterRequestId?: string;
  namespace: PublicDnsNamespaceChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePublicDnsNamespaceRequestSchema: Schema<UpdatePublicDnsNamespaceRequest> =
  s.object<UpdatePublicDnsNamespaceRequest>(
    {
      id: s.string(),
      updaterRequestId: s.optional(s.string()),
      namespace: publicDnsNamespaceChangeSchema,
      _keysMap: {
        id: "Id",
        updaterRequestId: "UpdaterRequestId",
        namespace: "Namespace",
      },
    },
    { additionalProperties: s.json() },
  );
