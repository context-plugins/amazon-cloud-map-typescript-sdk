import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namespacePropertiesSchema, type NamespaceProperties } from "./namespace-properties.js";
import { typeNamespaceSummarySchema, type TypeNamespaceSummary } from "./type-namespace-summary.js";

export type NamespaceSummary = {
  /** The ID of the namespace. */
  id?: string;
  /** The Amazon Resource Name (ARN) that Cloud Map assigns to the namespace when you create it. */
  arn?: string;
  /**
   * The ID of the Amazon Web Services account that created the namespace. If this isn't your
   * account ID, it's the ID of the account that shared the namespace with your account. For more
   * information about shared namespaces, see Cross-account Cloud Map namespace sharing in the Cloud
   * Map Developer Guide.
   */
  resourceOwner?: string;
  /**
   * The name of the namespace. When you create a namespace, Cloud Map automatically creates a Route
   * 53 hosted zone that has the same name as the namespace.
   */
  name?: string;
  /** The type of the namespace, either public or private. */
  type?: TypeNamespaceSummary;
  /** A description for the namespace. */
  description?: string;
  /** The number of services that were created using the namespace. */
  serviceCount?: number;
  properties?: NamespaceProperties;
  /** The date and time that the namespace was created. */
  createDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namespaceSummarySchema: Schema<NamespaceSummary> = s.object<NamespaceSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    resourceOwner: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeNamespaceSummarySchema)),
    description: s.optional(s.string()),
    serviceCount: s.optional(s.int()),
    properties: s.optional(s.lazy(() => namespacePropertiesSchema)),
    createDate: s.optional(s.dateTime()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      resourceOwner: "ResourceOwner",
      name: "Name",
      type: "Type",
      description: "Description",
      serviceCount: "ServiceCount",
      properties: "Properties",
      createDate: "CreateDate",
    },
  },
  { additionalProperties: s.json() },
);
