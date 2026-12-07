import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privateDnsPropertiesMutableSchema,
  type PrivateDnsPropertiesMutable,
} from "./private-dns-properties-mutable.js";

export type PrivateDnsNamespaceProperties = {
  dnsProperties: PrivateDnsPropertiesMutable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateDnsNamespacePropertiesSchema: Schema<PrivateDnsNamespaceProperties> =
  s.object<PrivateDnsNamespaceProperties>(
    {
      dnsProperties: privateDnsPropertiesMutableSchema,
      _keysMap: {
        dnsProperties: "DnsProperties",
      },
    },
    { additionalProperties: s.json() },
  );
