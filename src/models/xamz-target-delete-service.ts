import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteService = {
  Route53AutoNamingV20170314DeleteService: "Route53AutoNaming_v20170314.DeleteService",
} as const;
export type XAmzTargetDeleteService =
  | (typeof XAmzTargetDeleteService)[keyof typeof XAmzTargetDeleteService]
  | (string & {});

export const xAmzTargetDeleteServiceSchema: EnumSchema<XAmzTargetDeleteService> =
  s.enumOf<XAmzTargetDeleteService>(XAmzTargetDeleteService);
