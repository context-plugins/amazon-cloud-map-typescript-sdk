import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstanceRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that the instance is associated with. For
   * services created in a shared namespace, specify the service ARN. For more information about
   * shared namespaces, see Cross-account Cloud Map namespace sharing in the Cloud Map Developer
   * Guide.
   */
  serviceId: string;
  /** The ID of the instance that you want to get information about. */
  instanceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceRequestSchema: Schema<GetInstanceRequest> = s.object<GetInstanceRequest>(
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
