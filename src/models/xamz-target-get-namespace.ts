import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetNamespace = {
  Route53AutoNamingV20170314GetNamespace: "Route53AutoNaming_v20170314.GetNamespace",
} as const;
export type XAmzTargetGetNamespace =
  | (typeof XAmzTargetGetNamespace)[keyof typeof XAmzTargetGetNamespace]
  | (string & {});

export const xAmzTargetGetNamespaceSchema: EnumSchema<XAmzTargetGetNamespace> =
  s.enumOf<XAmzTargetGetNamespace>(XAmzTargetGetNamespace);
