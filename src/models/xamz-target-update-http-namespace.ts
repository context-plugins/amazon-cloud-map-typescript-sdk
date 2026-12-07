import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateHttpNamespace = {
  Route53AutoNamingV20170314UpdateHttpNamespace: "Route53AutoNaming_v20170314.UpdateHttpNamespace",
} as const;
export type XAmzTargetUpdateHttpNamespace =
  | (typeof XAmzTargetUpdateHttpNamespace)[keyof typeof XAmzTargetUpdateHttpNamespace]
  | (string & {});

export const xAmzTargetUpdateHttpNamespaceSchema: EnumSchema<XAmzTargetUpdateHttpNamespace> =
  s.enumOf<XAmzTargetUpdateHttpNamespace>(XAmzTargetUpdateHttpNamespace);
