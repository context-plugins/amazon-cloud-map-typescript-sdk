import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namespacePropertiesSchema, type NamespaceProperties } from "./namespace-properties.js";
import { typeSchema, type Type } from "./type.js";

export type Namespace = {
  /** The ID of a namespace. */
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
  /** The name of the namespace, such as example.com. */
  name?: string;
  /**
   * The type of the namespace. The methods for discovering instances depends on the value that you
   * specify: HTTP Instances can be discovered only programmatically, using the Cloud Map
   * DiscoverInstances API. DNS_PUBLIC Instances can be discovered using public DNS queries and
   * using the DiscoverInstances API. DNS_PRIVATE Instances can be discovered using DNS queries in
   * VPCs and using the DiscoverInstances API.
   */
  type?: Type;
  /** The description that you specify for the namespace when you create it. */
  description?: string;
  /** The number of services that are associated with the namespace. */
  serviceCount?: number;
  properties?: NamespaceProperties;
  /**
   * The date that the namespace was created, in Unix date/time format and Coordinated Universal
   * Time (UTC). The value of CreateDate is accurate to milliseconds. For example, the value
   * 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.
   */
  createDate?: Date;
  /**
   * A unique string that identifies the request and that allows failed requests to be retried
   * without the risk of running an operation twice.
   */
  creatorRequestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namespaceSchema: Schema<Namespace> = s.object<Namespace>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    resourceOwner: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSchema)),
    description: s.optional(s.string()),
    serviceCount: s.optional(s.int()),
    properties: s.optional(s.lazy(() => namespacePropertiesSchema)),
    createDate: s.optional(s.dateTime()),
    creatorRequestId: s.optional(s.string()),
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
      creatorRequestId: "CreatorRequestId",
    },
  },
  { additionalProperties: s.json() },
);
