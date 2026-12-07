import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetNamespaceRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the namespace that you want to get information about.
   * For namespaces shared with your Amazon Web Services account, specify the namespace ARN. For
   * more information about shared namespaces, see Cross-account Cloud Map namespace sharing in the
   * Cloud Map Developer Guide
   */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNamespaceRequestSchema: Schema<GetNamespaceRequest> = s.object<GetNamespaceRequest>(
  {
    id: s.string(),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
