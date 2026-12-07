import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicDnsPropertiesMutableSchema,
  type PublicDnsPropertiesMutable,
} from "./public-dns-properties-mutable.js";

export type PublicDnsNamespaceProperties = {
  dnsProperties: PublicDnsPropertiesMutable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicDnsNamespacePropertiesSchema: Schema<PublicDnsNamespaceProperties> =
  s.object<PublicDnsNamespaceProperties>(
    {
      dnsProperties: publicDnsPropertiesMutableSchema,
      _keysMap: {
        dnsProperties: "DnsProperties",
      },
    },
    { additionalProperties: s.json() },
  );
