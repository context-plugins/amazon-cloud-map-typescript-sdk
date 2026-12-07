import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpNamespaceChange = {
  /** An updated description for the HTTP namespace. */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpNamespaceChangeSchema: Schema<HttpNamespaceChange> = s.object<HttpNamespaceChange>(
  {
    description: s.string(),
    _keysMap: {
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
