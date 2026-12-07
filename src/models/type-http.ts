import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the systems that can be used to discover the service instances. DNS_HTTP The service
 * instances can be discovered using either DNS queries or the DiscoverInstances API operation. HTTP
 * The service instances can only be discovered using the DiscoverInstances API operation. DNS
 * Reserved.
 */
export const TypeHttp = {
  Http: "HTTP",
  DnsHttp: "DNS_HTTP",
  Dns: "DNS",
} as const;
export type TypeHttp = (typeof TypeHttp)[keyof typeof TypeHttp] | (string & {});

export const typeHttpSchema: EnumSchema<TypeHttp> = s.enumOf<TypeHttp>(TypeHttp);
