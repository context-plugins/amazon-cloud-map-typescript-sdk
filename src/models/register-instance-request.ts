import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterInstanceRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that you want to use for settings for the
   * instance. For services created in a shared namespace, specify the service ARN. For more
   * information about shared namespaces, see Cross-account Cloud Map namespace sharing in the Cloud
   * Map Developer Guide.
   */
  serviceId: string;
  /**
   * An identifier that you want to associate with the instance. Note the following: If the service
   * that's specified by ServiceId includes settings for an SRV record, the value of InstanceId is
   * automatically included as part of the value for the SRV record. For more information, see
   * DnsRecord > Type. You can use this value to update an existing instance. To register a new
   * instance, you must specify a value that's unique among instances that you register by using the
   * same service. If you specify an existing InstanceId and ServiceId, Cloud Map updates the
   * existing DNS records, if any. If there's also
   */
  instanceId: string;
  /**
   * A unique string that identifies the request and that allows failed RegisterInstance requests to
   * be retried without the risk of executing the operation twice. You must use a unique
   * CreatorRequestId string every time you submit a RegisterInstance request if you're registering
   * additional instances for the same namespace and service. CreatorRequestId can be any unique
   * string (for example, a date/time stamp).
   */
  creatorRequestId?: string;
  /**
   * A string map that contains the following information for the service that you specify in
   * ServiceId: The attributes that apply to the records that are defined in the service. For each
   * attribute, the applicable value. Do not include sensitive information in the attributes if the
   * namespace is discoverable by public DNS queries. The following are the supported attribute
   * keys. AWS_ALIAS_DNS_NAME If you want Cloud Map to create an Amazon Route 53 alias record that
   * routes traffic to an Elastic Load Balancing load balancer, specify the DNS name that's
   * associated with the load balancer. For information
   */
  attributes: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerInstanceRequestSchema: Schema<RegisterInstanceRequest> =
  s.object<RegisterInstanceRequest>(
    {
      serviceId: s.string(),
      instanceId: s.string(),
      creatorRequestId: s.optional(s.string()),
      attributes: s.record(s.string(), s.string()),
      _keysMap: {
        serviceId: "ServiceId",
        instanceId: "InstanceId",
        creatorRequestId: "CreatorRequestId",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
