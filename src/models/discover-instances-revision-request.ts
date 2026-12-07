import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiscoverInstancesRevisionRequest = {
  /**
   * The HttpName name of the namespace. The HttpName is found in the HttpProperties member of the
   * Properties member of the namespace.
   */
  namespaceName: string;
  /** The name of the service that you specified when you registered the instance. */
  serviceName: string;
  /**
   * The ID of the Amazon Web Services account that owns the namespace associated with the instance,
   * as specified in the namespace ResourceOwner field. For instances associated with namespaces
   * that are shared with your account, you must specify an OwnerAccount. For more information about
   * shared namespaces, see Cross-account Cloud Map namespace sharing in the Cloud Map Developer
   * Guide.
   */
  ownerAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discoverInstancesRevisionRequestSchema: Schema<DiscoverInstancesRevisionRequest> =
  s.object<DiscoverInstancesRevisionRequest>(
    {
      namespaceName: s.string(),
      serviceName: s.string(),
      ownerAccount: s.optional(s.string()),
      _keysMap: {
        namespaceName: "NamespaceName",
        serviceName: "ServiceName",
        ownerAccount: "OwnerAccount",
      },
    },
    { additionalProperties: s.json() },
  );
