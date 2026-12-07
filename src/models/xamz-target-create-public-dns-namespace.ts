import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePublicDnsNamespace = {
  Route53AutoNamingV20170314CreatePublicDnsNamespace: "Route53AutoNaming_v20170314.CreatePublicDnsNamespace",
} as const;
export type XAmzTargetCreatePublicDnsNamespace =
  | (typeof XAmzTargetCreatePublicDnsNamespace)[keyof typeof XAmzTargetCreatePublicDnsNamespace]
  | (string & {});

export const xAmzTargetCreatePublicDnsNamespaceSchema: EnumSchema<XAmzTargetCreatePublicDnsNamespace> =
  s.enumOf<XAmzTargetCreatePublicDnsNamespace>(XAmzTargetCreatePublicDnsNamespace);
