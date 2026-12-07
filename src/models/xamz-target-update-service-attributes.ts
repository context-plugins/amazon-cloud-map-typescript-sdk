import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateServiceAttributes = {
  Route53AutoNamingV20170314UpdateServiceAttributes: "Route53AutoNaming_v20170314.UpdateServiceAttributes",
} as const;
export type XAmzTargetUpdateServiceAttributes =
  | (typeof XAmzTargetUpdateServiceAttributes)[keyof typeof XAmzTargetUpdateServiceAttributes]
  | (string & {});

export const xAmzTargetUpdateServiceAttributesSchema: EnumSchema<XAmzTargetUpdateServiceAttributes> =
  s.enumOf<XAmzTargetUpdateServiceAttributes>(XAmzTargetUpdateServiceAttributes);
