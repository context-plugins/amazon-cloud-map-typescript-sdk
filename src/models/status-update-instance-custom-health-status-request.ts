import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The new status of the instance, HEALTHY or UNHEALTHY. */
export const StatusUpdateInstanceCustomHealthStatusRequest = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type StatusUpdateInstanceCustomHealthStatusRequest =
  | (typeof StatusUpdateInstanceCustomHealthStatusRequest)[keyof typeof StatusUpdateInstanceCustomHealthStatusRequest]
  | (string & {});

export const statusUpdateInstanceCustomHealthStatusRequestSchema: EnumSchema<StatusUpdateInstanceCustomHealthStatusRequest> =
  s.enumOf<StatusUpdateInstanceCustomHealthStatusRequest>(StatusUpdateInstanceCustomHealthStatusRequest);
