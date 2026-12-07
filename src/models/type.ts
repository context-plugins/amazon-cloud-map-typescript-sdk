import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the namespace. The methods for discovering instances depends on the value that you
 * specify: HTTP Instances can be discovered only programmatically, using the Cloud Map
 * DiscoverInstances API. DNS_PUBLIC Instances can be discovered using public DNS queries and using
 * the DiscoverInstances API. DNS_PRIVATE Instances can be discovered using DNS queries in VPCs and
 * using the DiscoverInstances API.
 */
export const Type = {
  DnsPublic: "DNS_PUBLIC",
  DnsPrivate: "DNS_PRIVATE",
  Http: "HTTP",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
