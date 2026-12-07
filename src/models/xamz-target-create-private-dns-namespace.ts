import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePrivateDnsNamespace = {
  Route53AutoNamingV20170314CreatePrivateDnsNamespace:
    "Route53AutoNaming_v20170314.CreatePrivateDnsNamespace",
} as const;
export type XAmzTargetCreatePrivateDnsNamespace =
  | (typeof XAmzTargetCreatePrivateDnsNamespace)[keyof typeof XAmzTargetCreatePrivateDnsNamespace]
  | (string & {});

export const xAmzTargetCreatePrivateDnsNamespaceSchema: EnumSchema<XAmzTargetCreatePrivateDnsNamespace> =
  s.enumOf<XAmzTargetCreatePrivateDnsNamespace>(XAmzTargetCreatePrivateDnsNamespace);
