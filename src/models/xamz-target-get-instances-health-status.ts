import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstancesHealthStatus = {
  Route53AutoNamingV20170314GetInstancesHealthStatus: "Route53AutoNaming_v20170314.GetInstancesHealthStatus",
} as const;
export type XAmzTargetGetInstancesHealthStatus =
  | (typeof XAmzTargetGetInstancesHealthStatus)[keyof typeof XAmzTargetGetInstancesHealthStatus]
  | (string & {});

export const xAmzTargetGetInstancesHealthStatusSchema: EnumSchema<XAmzTargetGetInstancesHealthStatus> =
  s.enumOf<XAmzTargetGetInstancesHealthStatus>(XAmzTargetGetInstancesHealthStatus);
