import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterInstance = {
  Route53AutoNamingV20170314RegisterInstance: "Route53AutoNaming_v20170314.RegisterInstance",
} as const;
export type XAmzTargetRegisterInstance =
  | (typeof XAmzTargetRegisterInstance)[keyof typeof XAmzTargetRegisterInstance]
  | (string & {});

export const xAmzTargetRegisterInstanceSchema: EnumSchema<XAmzTargetRegisterInstance> =
  s.enumOf<XAmzTargetRegisterInstance>(XAmzTargetRegisterInstance);
