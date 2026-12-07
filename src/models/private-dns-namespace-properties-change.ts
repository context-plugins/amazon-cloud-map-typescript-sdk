import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privateDnsPropertiesMutableChangeSchema,
  type PrivateDnsPropertiesMutableChange,
} from "./private-dns-properties-mutable-change.js";

export type PrivateDnsNamespacePropertiesChange = {
  dnsProperties: PrivateDnsPropertiesMutableChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateDnsNamespacePropertiesChangeSchema: Schema<PrivateDnsNamespacePropertiesChange> =
  s.object<PrivateDnsNamespacePropertiesChange>(
    {
      dnsProperties: privateDnsPropertiesMutableChangeSchema,
      _keysMap: {
        dnsProperties: "DnsProperties",
      },
    },
    { additionalProperties: s.json() },
  );
