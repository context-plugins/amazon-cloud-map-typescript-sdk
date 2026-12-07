import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateService = {
  Route53AutoNamingV20170314UpdateService: "Route53AutoNaming_v20170314.UpdateService",
} as const;
export type XAmzTargetUpdateService =
  | (typeof XAmzTargetUpdateService)[keyof typeof XAmzTargetUpdateService]
  | (string & {});

export const xAmzTargetUpdateServiceSchema: EnumSchema<XAmzTargetUpdateService> =
  s.enumOf<XAmzTargetUpdateService>(XAmzTargetUpdateService);
