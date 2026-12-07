import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListInstances = {
  Route53AutoNamingV20170314ListInstances: "Route53AutoNaming_v20170314.ListInstances",
} as const;
export type XAmzTargetListInstances =
  | (typeof XAmzTargetListInstances)[keyof typeof XAmzTargetListInstances]
  | (string & {});

export const xAmzTargetListInstancesSchema: EnumSchema<XAmzTargetListInstances> =
  s.enumOf<XAmzTargetListInstances>(XAmzTargetListInstances);
