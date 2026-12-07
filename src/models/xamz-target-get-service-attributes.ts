import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetServiceAttributes = {
  Route53AutoNamingV20170314GetServiceAttributes: "Route53AutoNaming_v20170314.GetServiceAttributes",
} as const;
export type XAmzTargetGetServiceAttributes =
  | (typeof XAmzTargetGetServiceAttributes)[keyof typeof XAmzTargetGetServiceAttributes]
  | (string & {});

export const xAmzTargetGetServiceAttributesSchema: EnumSchema<XAmzTargetGetServiceAttributes> =
  s.enumOf<XAmzTargetGetServiceAttributes>(XAmzTargetGetServiceAttributes);
