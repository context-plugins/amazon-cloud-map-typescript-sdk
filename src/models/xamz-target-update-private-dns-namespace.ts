import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePrivateDnsNamespace = {
  Route53AutoNamingV20170314UpdatePrivateDnsNamespace:
    "Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace",
} as const;
export type XAmzTargetUpdatePrivateDnsNamespace =
  | (typeof XAmzTargetUpdatePrivateDnsNamespace)[keyof typeof XAmzTargetUpdatePrivateDnsNamespace]
  | (string & {});

export const xAmzTargetUpdatePrivateDnsNamespaceSchema: EnumSchema<XAmzTargetUpdatePrivateDnsNamespace> =
  s.enumOf<XAmzTargetUpdatePrivateDnsNamespace>(XAmzTargetUpdatePrivateDnsNamespace);
