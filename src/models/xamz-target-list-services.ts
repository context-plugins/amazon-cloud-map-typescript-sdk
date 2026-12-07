import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListServices = {
  Route53AutoNamingV20170314ListServices: "Route53AutoNaming_v20170314.ListServices",
} as const;
export type XAmzTargetListServices =
  | (typeof XAmzTargetListServices)[keyof typeof XAmzTargetListServices]
  | (string & {});

export const xAmzTargetListServicesSchema: EnumSchema<XAmzTargetListServices> =
  s.enumOf<XAmzTargetListServices>(XAmzTargetListServices);
