import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicDnsPropertiesMutableChangeSchema,
  type PublicDnsPropertiesMutableChange,
} from "./public-dns-properties-mutable-change.js";

export type PublicDnsNamespacePropertiesChange = {
  dnsProperties: PublicDnsPropertiesMutableChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicDnsNamespacePropertiesChangeSchema: Schema<PublicDnsNamespacePropertiesChange> =
  s.object<PublicDnsNamespacePropertiesChange>(
    {
      dnsProperties: publicDnsPropertiesMutableChangeSchema,
      _keysMap: {
        dnsProperties: "DnsProperties",
      },
    },
    { additionalProperties: s.json() },
  );
