import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOperation = {
  Route53AutoNamingV20170314GetOperation: "Route53AutoNaming_v20170314.GetOperation",
} as const;
export type XAmzTargetGetOperation =
  | (typeof XAmzTargetGetOperation)[keyof typeof XAmzTargetGetOperation]
  | (string & {});

export const xAmzTargetGetOperationSchema: EnumSchema<XAmzTargetGetOperation> =
  s.enumOf<XAmzTargetGetOperation>(XAmzTargetGetOperation);
