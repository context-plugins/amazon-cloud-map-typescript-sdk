import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNamespaceRequest = {
  /** The ID or Amazon Resource Name (ARN) of the namespace that you want to delete. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNamespaceRequestSchema: Schema<DeleteNamespaceRequest> = s.object<DeleteNamespaceRequest>(
  {
    id: s.string(),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
