import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePublicDnsNamespace = {
  Route53AutoNamingV20170314UpdatePublicDnsNamespace: "Route53AutoNaming_v20170314.UpdatePublicDnsNamespace",
} as const;
export type XAmzTargetUpdatePublicDnsNamespace =
  | (typeof XAmzTargetUpdatePublicDnsNamespace)[keyof typeof XAmzTargetUpdatePublicDnsNamespace]
  | (string & {});

export const xAmzTargetUpdatePublicDnsNamespaceSchema: EnumSchema<XAmzTargetUpdatePublicDnsNamespace> =
  s.enumOf<XAmzTargetUpdatePublicDnsNamespace>(XAmzTargetUpdatePublicDnsNamespace);
