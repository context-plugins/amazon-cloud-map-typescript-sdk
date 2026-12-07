import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudMapServiceAttributeApi = {
  Route53AutoNamingV20170314DeleteServiceAttributes: "Route53AutoNaming_v20170314.DeleteServiceAttributes",
} as const;
export type XAmzTargetAwsCloudMapServiceAttributeApi =
  | (typeof XAmzTargetAwsCloudMapServiceAttributeApi)[keyof typeof XAmzTargetAwsCloudMapServiceAttributeApi]
  | (string & {});

export const xAmzTargetAwsCloudMapServiceAttributeApiSchema: EnumSchema<XAmzTargetAwsCloudMapServiceAttributeApi> =
  s.enumOf<XAmzTargetAwsCloudMapServiceAttributeApi>(XAmzTargetAwsCloudMapServiceAttributeApi);
