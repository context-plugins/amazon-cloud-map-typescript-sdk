import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsPropertiesSchema, type DnsProperties } from "./dns-properties.js";
import { httpPropertiesSchema, type HttpProperties } from "./http-properties.js";

export type NamespaceProperties = {
  dnsProperties?: DnsProperties;
  httpProperties?: HttpProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namespacePropertiesSchema: Schema<NamespaceProperties> = s.object<NamespaceProperties>(
  {
    dnsProperties: s.optional(s.lazy(() => dnsPropertiesSchema)),
    httpProperties: s.optional(s.lazy(() => httpPropertiesSchema)),
    _keysMap: {
      dnsProperties: "DnsProperties",
      httpProperties: "HttpProperties",
    },
  },
  { additionalProperties: s.json() },
);
