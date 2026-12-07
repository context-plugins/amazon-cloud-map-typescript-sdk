import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceAttributes = {
  /** The ARN of the service that the attributes are associated with. */
  serviceArn?: string;
  /**
   * The ID of the Amazon Web Services account that created the namespace with which the service is
   * associated. If this isn't your account ID, it is the ID of the account that shared the
   * namespace with your account. For more information about shared namespaces, see Cross-account
   * Cloud Map namespace sharing in the Cloud Map Developer Guide.
   */
  resourceOwner?: string;
  /**
   * A string map that contains the following information for the service that you specify in
   * ServiceArn: The attributes that apply to the service. For each attribute, the applicable value.
   * You can specify a total of 30 attributes.
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceAttributesSchema: Schema<ServiceAttributes> = s.object<ServiceAttributes>(
  {
    serviceArn: s.optional(s.string()),
    resourceOwner: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      serviceArn: "ServiceArn",
      resourceOwner: "ResourceOwner",
      attributes: "Attributes",
    },
  },
  { additionalProperties: s.json() },
);
