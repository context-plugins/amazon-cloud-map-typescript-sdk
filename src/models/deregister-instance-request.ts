import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterInstanceRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that the instance is associated with. If
   * the namespace associated with the service is shared with your account, specify the service ARN.
   * For more information about shared namespaces, see Cross-account Cloud Map namespace sharing in
   * the Cloud Map Developer Guide.
   */
  serviceId: string;
  /** The value that you specified for Id in the RegisterInstance request. */
  instanceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterInstanceRequestSchema: Schema<DeregisterInstanceRequest> =
  s.object<DeregisterInstanceRequest>(
    {
      serviceId: s.string(),
      instanceId: s.string(),
      _keysMap: {
        serviceId: "ServiceId",
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
