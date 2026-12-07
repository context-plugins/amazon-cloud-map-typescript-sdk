import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DuplicateRequestError = {
  message?: string;
  /** The ID of the operation that's already in progress. */
  duplicateOperationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const duplicateRequestErrorSchema: Schema<DuplicateRequestError> = s.object<DuplicateRequestError>(
  {
    message: s.optional(s.string()),
    duplicateOperationId: s.optional(s.string()),
    _keysMap: {
      message: "Message",
      duplicateOperationId: "DuplicateOperationId",
    },
  },
  { additionalProperties: s.json() },
);
