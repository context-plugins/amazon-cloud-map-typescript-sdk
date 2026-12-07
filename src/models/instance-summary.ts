import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceSummary = {
  /** The ID for an instance that you created by using a specified service. */
  id?: string;
  /**
   * A string map that contains the following information: The attributes that are associated with
   * the instance. For each attribute, the applicable value. Supported attribute keys include the
   * following: AWS_ALIAS_DNS_NAME For an alias record that routes traffic to an Elastic Load
   * Balancing load balancer, the DNS name that's associated with the load balancer.
   * AWS_EC2_INSTANCE_ID (HTTP namespaces only) The Amazon EC2 instance ID for the instance. When
   * the AWS_EC2_INSTANCE_ID attribute is specified, then the AWS_INSTANCE_IPV4 attribute contains
   * the primary private IPv4 address. AWS_INIT_HEALTH_STATUS
   */
  attributes?: Record<string, string>;
  /**
   * The ID of the Amazon Web Services account that registered the instance. If this isn't your
   * account ID, it's the ID of the account that shared the namespace with your account or the ID of
   * another account with which the namespace has been shared. For more information about shared
   * namespaces, see Cross-account Cloud Map namespace sharing in the Cloud Map Developer Guide.
   */
  createdByAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSummarySchema: Schema<InstanceSummary> = s.object<InstanceSummary>(
  {
    id: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    createdByAccount: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      attributes: "Attributes",
      createdByAccount: "CreatedByAccount",
    },
  },
  { additionalProperties: s.json() },
);
