import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateInstanceCustomHealthStatusRequestSchema,
  type StatusUpdateInstanceCustomHealthStatusRequest,
} from "./status-update-instance-custom-health-status-request.js";

export type UpdateInstanceCustomHealthStatusRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that includes the configuration for the
   * custom health check that you want to change the status for. For services created in a shared
   * namespace, specify the service ARN. For more information about shared namespaces, see
   * Cross-account Cloud Map namespace sharing in the Cloud Map Developer Guide.
   */
  serviceId: string;
  /** The ID of the instance that you want to change the health status for. */
  instanceId: string;
  /** The new status of the instance, HEALTHY or UNHEALTHY. */
  status: StatusUpdateInstanceCustomHealthStatusRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInstanceCustomHealthStatusRequestSchema: Schema<UpdateInstanceCustomHealthStatusRequest> =
  s.object<UpdateInstanceCustomHealthStatusRequest>(
    {
      serviceId: s.string(),
      instanceId: s.string(),
      status: statusUpdateInstanceCustomHealthStatusRequestSchema,
      _keysMap: {
        serviceId: "ServiceId",
        instanceId: "InstanceId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
