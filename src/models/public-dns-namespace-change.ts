import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicDnsNamespacePropertiesChangeSchema,
  type PublicDnsNamespacePropertiesChange,
} from "./public-dns-namespace-properties-change.js";

export type PublicDnsNamespaceChange = {
  /** An updated description for the public DNS namespace. */
  description?: string;
  properties?: PublicDnsNamespacePropertiesChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicDnsNamespaceChangeSchema: Schema<PublicDnsNamespaceChange> =
  s.object<PublicDnsNamespaceChange>(
    {
      description: s.optional(s.string()),
      properties: s.optional(s.lazy(() => publicDnsNamespacePropertiesChangeSchema)),
      _keysMap: {
        description: "Description",
        properties: "Properties",
      },
    },
    { additionalProperties: s.json() },
  );
