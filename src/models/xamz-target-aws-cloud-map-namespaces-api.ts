import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudMapNamespacesApi = {
  Route53AutoNamingV20170314DeleteNamespace: "Route53AutoNaming_v20170314.DeleteNamespace",
} as const;
export type XAmzTargetAwsCloudMapNamespacesApi =
  | (typeof XAmzTargetAwsCloudMapNamespacesApi)[keyof typeof XAmzTargetAwsCloudMapNamespacesApi]
  | (string & {});

export const xAmzTargetAwsCloudMapNamespacesApiSchema: EnumSchema<XAmzTargetAwsCloudMapNamespacesApi> =
  s.enumOf<XAmzTargetAwsCloudMapNamespacesApi>(XAmzTargetAwsCloudMapNamespacesApi);
