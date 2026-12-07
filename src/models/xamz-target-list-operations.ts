import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListOperations = {
  Route53AutoNamingV20170314ListOperations: "Route53AutoNaming_v20170314.ListOperations",
} as const;
export type XAmzTargetListOperations =
  | (typeof XAmzTargetListOperations)[keyof typeof XAmzTargetListOperations]
  | (string & {});

export const xAmzTargetListOperationsSchema: EnumSchema<XAmzTargetListOperations> =
  s.enumOf<XAmzTargetListOperations>(XAmzTargetListOperations);
