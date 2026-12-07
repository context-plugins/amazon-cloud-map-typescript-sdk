import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateHttpNamespace = {
  Route53AutoNamingV20170314CreateHttpNamespace: "Route53AutoNaming_v20170314.CreateHttpNamespace",
} as const;
export type XAmzTargetCreateHttpNamespace =
  | (typeof XAmzTargetCreateHttpNamespace)[keyof typeof XAmzTargetCreateHttpNamespace]
  | (string & {});

export const xAmzTargetCreateHttpNamespaceSchema: EnumSchema<XAmzTargetCreateHttpNamespace> =
  s.enumOf<XAmzTargetCreateHttpNamespace>(XAmzTargetCreateHttpNamespace);
