import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateInstanceCustomHealthStatus = {
  Route53AutoNamingV20170314UpdateInstanceCustomHealthStatus:
    "Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus",
} as const;
export type XAmzTargetUpdateInstanceCustomHealthStatus =
  | (typeof XAmzTargetUpdateInstanceCustomHealthStatus)[keyof typeof XAmzTargetUpdateInstanceCustomHealthStatus]
  | (string & {});

export const xAmzTargetUpdateInstanceCustomHealthStatusSchema: EnumSchema<XAmzTargetUpdateInstanceCustomHealthStatus> =
  s.enumOf<XAmzTargetUpdateInstanceCustomHealthStatus>(XAmzTargetUpdateInstanceCustomHealthStatus);
