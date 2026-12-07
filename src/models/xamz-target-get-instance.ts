import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstance = {
  Route53AutoNamingV20170314GetInstance: "Route53AutoNaming_v20170314.GetInstance",
} as const;
export type XAmzTargetGetInstance =
  | (typeof XAmzTargetGetInstance)[keyof typeof XAmzTargetGetInstance]
  | (string & {});

export const xAmzTargetGetInstanceSchema: EnumSchema<XAmzTargetGetInstance> =
  s.enumOf<XAmzTargetGetInstance>(XAmzTargetGetInstance);
