import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudMapServicesApi = {
  Route53AutoNamingV20170314CreateService: "Route53AutoNaming_v20170314.CreateService",
} as const;
export type XAmzTargetAwsCloudMapServicesApi =
  | (typeof XAmzTargetAwsCloudMapServicesApi)[keyof typeof XAmzTargetAwsCloudMapServicesApi]
  | (string & {});

export const xAmzTargetAwsCloudMapServicesApiSchema: EnumSchema<XAmzTargetAwsCloudMapServicesApi> =
  s.enumOf<XAmzTargetAwsCloudMapServicesApi>(XAmzTargetAwsCloudMapServicesApi);
