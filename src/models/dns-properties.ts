import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { soaSchema, type Soa } from "./soa.js";

export type DnsProperties = {
  /** The ID for the Route 53 hosted zone that Cloud Map creates when you create a namespace. */
  hostedZoneId?: string;
  soa?: Soa;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsPropertiesSchema: Schema<DnsProperties> = s.object<DnsProperties>(
  {
    hostedZoneId: s.optional(s.string()),
    soa: s.optional(s.lazy(() => soaSchema)),
    _keysMap: {
      hostedZoneId: "HostedZoneId",
      soa: "SOA",
    },
  },
  { additionalProperties: s.json() },
);
