import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTagResource = {
  Route53AutoNamingV20170314TagResource: "Route53AutoNaming_v20170314.TagResource",
} as const;
export type XAmzTargetTagResource =
  | (typeof XAmzTargetTagResource)[keyof typeof XAmzTargetTagResource]
  | (string & {});

export const xAmzTargetTagResourceSchema: EnumSchema<XAmzTargetTagResource> =
  s.enumOf<XAmzTargetTagResource>(XAmzTargetTagResource);
