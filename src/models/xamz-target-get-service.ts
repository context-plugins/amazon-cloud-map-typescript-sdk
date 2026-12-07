import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetService = {
  Route53AutoNamingV20170314GetService: "Route53AutoNaming_v20170314.GetService",
} as const;
export type XAmzTargetGetService =
  | (typeof XAmzTargetGetService)[keyof typeof XAmzTargetGetService]
  | (string & {});

export const xAmzTargetGetServiceSchema: EnumSchema<XAmzTargetGetService> =
  s.enumOf<XAmzTargetGetService>(XAmzTargetGetService);
