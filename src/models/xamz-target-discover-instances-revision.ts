import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDiscoverInstancesRevision = {
  Route53AutoNamingV20170314DiscoverInstancesRevision:
    "Route53AutoNaming_v20170314.DiscoverInstancesRevision",
} as const;
export type XAmzTargetDiscoverInstancesRevision =
  | (typeof XAmzTargetDiscoverInstancesRevision)[keyof typeof XAmzTargetDiscoverInstancesRevision]
  | (string & {});

export const xAmzTargetDiscoverInstancesRevisionSchema: EnumSchema<XAmzTargetDiscoverInstancesRevision> =
  s.enumOf<XAmzTargetDiscoverInstancesRevision>(XAmzTargetDiscoverInstancesRevision);
