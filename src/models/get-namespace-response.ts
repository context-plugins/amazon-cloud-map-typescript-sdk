import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namespaceSchema, type Namespace } from "./namespace.js";

export type GetNamespaceResponse = {
  namespace?: Namespace;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNamespaceResponseSchema: Schema<GetNamespaceResponse> = s.object<GetNamespaceResponse>(
  {
    namespace: s.optional(s.lazy(() => namespaceSchema)),
    _keysMap: {
      namespace: "Namespace",
    },
  },
  { additionalProperties: s.json() },
);
