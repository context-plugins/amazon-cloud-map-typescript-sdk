import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateHttpNamespaceRequest = {
  /** The name that you want to assign to this namespace. */
  name: string;
  /**
   * A unique string that identifies the request and that allows failed CreateHttpNamespace requests
   * to be retried without the risk of running the operation twice. CreatorRequestId can be any
   * unique string (for example, a date/time stamp).
   */
  creatorRequestId?: string;
  /** A description for the namespace. */
  description?: string;
  /**
   * The tags to add to the namespace. Each tag consists of a key and an optional value that you
   * define. Tags keys can be up to 128 characters in length, and tag values can be up to 256
   * characters in length.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createHttpNamespaceRequestSchema: Schema<CreateHttpNamespaceRequest> =
  s.object<CreateHttpNamespaceRequest>(
    {
      name: s.string(),
      creatorRequestId: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        name: "Name",
        creatorRequestId: "CreatorRequestId",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
