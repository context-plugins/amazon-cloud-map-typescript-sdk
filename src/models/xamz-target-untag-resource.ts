import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUntagResource = {
  Route53AutoNamingV20170314UntagResource: "Route53AutoNaming_v20170314.UntagResource",
} as const;
export type XAmzTargetUntagResource =
  | (typeof XAmzTargetUntagResource)[keyof typeof XAmzTargetUntagResource]
  | (string & {});

export const xAmzTargetUntagResourceSchema: EnumSchema<XAmzTargetUntagResource> =
  s.enumOf<XAmzTargetUntagResource>(XAmzTargetUntagResource);
