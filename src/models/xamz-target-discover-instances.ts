import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDiscoverInstances = {
  Route53AutoNamingV20170314DiscoverInstances: "Route53AutoNaming_v20170314.DiscoverInstances",
} as const;
export type XAmzTargetDiscoverInstances =
  | (typeof XAmzTargetDiscoverInstances)[keyof typeof XAmzTargetDiscoverInstances]
  | (string & {});

export const xAmzTargetDiscoverInstancesSchema: EnumSchema<XAmzTargetDiscoverInstances> =
  s.enumOf<XAmzTargetDiscoverInstances>(XAmzTargetDiscoverInstances);
