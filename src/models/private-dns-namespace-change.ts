import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privateDnsNamespacePropertiesChangeSchema,
  type PrivateDnsNamespacePropertiesChange,
} from "./private-dns-namespace-properties-change.js";

export type PrivateDnsNamespaceChange = {
  /** An updated description for the private DNS namespace. */
  description?: string;
  properties?: PrivateDnsNamespacePropertiesChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateDnsNamespaceChangeSchema: Schema<PrivateDnsNamespaceChange> =
  s.object<PrivateDnsNamespaceChange>(
    {
      description: s.optional(s.string()),
      properties: s.optional(s.lazy(() => privateDnsNamespacePropertiesChangeSchema)),
      _keysMap: {
        description: "Description",
        properties: "Properties",
      },
    },
    { additionalProperties: s.json() },
  );
