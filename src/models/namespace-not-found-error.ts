import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NamespaceNotFoundError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namespaceNotFoundErrorSchema: Schema<NamespaceNotFoundError> = s.object<NamespaceNotFoundError>(
  {
    message: s.optional(s.string()),
    _keysMap: {
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
