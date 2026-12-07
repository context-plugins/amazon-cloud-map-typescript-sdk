import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  publicDnsNamespacePropertiesSchema,
  type PublicDnsNamespaceProperties,
} from "./public-dns-namespace-properties.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreatePublicDnsNamespaceRequest = {
  /**
   * The name that you want to assign to this namespace. Do not include sensitive information in the
   * name. The name is publicly available using DNS queries.
   */
  name: string;
  /**
   * A unique string that identifies the request and that allows failed CreatePublicDnsNamespace
   * requests to be retried without the risk of running the operation twice. CreatorRequestId can be
   * any unique string (for example, a date/timestamp).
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
  properties?: PublicDnsNamespaceProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPublicDnsNamespaceRequestSchema: Schema<CreatePublicDnsNamespaceRequest> =
  s.object<CreatePublicDnsNamespaceRequest>(
    {
      name: s.string(),
      creatorRequestId: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      properties: s.optional(s.lazy(() => publicDnsNamespacePropertiesSchema)),
      _keysMap: {
        name: "Name",
        creatorRequestId: "CreatorRequestId",
        description: "Description",
        tags: "Tags",
        properties: "Properties",
      },
    },
    { additionalProperties: s.json() },
  );
