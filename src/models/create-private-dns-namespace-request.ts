import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privateDnsNamespacePropertiesSchema,
  type PrivateDnsNamespaceProperties,
} from "./private-dns-namespace-properties.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreatePrivateDnsNamespaceRequest = {
  /**
   * The name that you want to assign to this namespace. When you create a private DNS namespace,
   * Cloud Map automatically creates an Amazon Route 53 private hosted zone that has the same name
   * as the namespace.
   */
  name: string;
  /**
   * A unique string that identifies the request and that allows failed CreatePrivateDnsNamespace
   * requests to be retried without the risk of running the operation twice. CreatorRequestId can be
   * any unique string (for example, a date/timestamp).
   */
  creatorRequestId?: string;
  /** A description for the namespace. */
  description?: string;
  /** The ID of the Amazon VPC that you want to associate the namespace with. */
  vpc: string;
  /**
   * The tags to add to the namespace. Each tag consists of a key and an optional value that you
   * define. Tags keys can be up to 128 characters in length, and tag values can be up to 256
   * characters in length.
   */
  tags?: Tag[];
  properties?: PrivateDnsNamespaceProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPrivateDnsNamespaceRequestSchema: Schema<CreatePrivateDnsNamespaceRequest> =
  s.object<CreatePrivateDnsNamespaceRequest>(
    {
      name: s.string(),
      creatorRequestId: s.optional(s.string()),
      description: s.optional(s.string()),
      vpc: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      properties: s.optional(s.lazy(() => privateDnsNamespacePropertiesSchema)),
      _keysMap: {
        name: "Name",
        creatorRequestId: "CreatorRequestId",
        description: "Description",
        vpc: "Vpc",
        tags: "Tags",
        properties: "Properties",
      },
    },
    { additionalProperties: s.json() },
  );
