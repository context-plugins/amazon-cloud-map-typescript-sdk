import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsConfigSchema, type DnsConfig } from "./dns-config.js";
import { healthCheckConfigSchema, type HealthCheckConfig } from "./health-check-config.js";
import { healthCheckCustomConfigSchema, type HealthCheckCustomConfig } from "./health-check-custom-config.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeCreateServiceRequestSchema,
  type TypeCreateServiceRequest,
} from "./type-create-service-request.js";

export type CreateServiceRequest = {
  /**
   * The name that you want to assign to the service. Do not include sensitive information in the
   * name if the namespace is discoverable by public DNS queries. If you want Cloud Map to create an
   * SRV record when you register an instance and you're using a system that requires a specific SRV
   * format, such as HAProxy, specify the following for Name: Start the name with an underscore (_),
   * such as _exampleservice. End the name with ._protocol, such as ._tcp. When you register an
   * instance, Cloud Map creates an SRV record and assigns a name to the record by concatenating the
   * service name and the namespace n
   */
  name: string;
  /**
   * The ID or Amazon Resource Name (ARN) of the namespace that you want to use to create the
   * service. For namespaces shared with your Amazon Web Services account, specify the namespace
   * ARN. For more information about shared namespaces, see Cross-account Cloud Map namespace
   * sharing in the Cloud Map Developer Guide.
   */
  namespaceId?: string;
  /**
   * A unique string that identifies the request and that allows failed CreateService requests to be
   * retried without the risk of running the operation twice. CreatorRequestId can be any unique
   * string (for example, a date/timestamp).
   */
  creatorRequestId?: string;
  /** A description for the service. */
  description?: string;
  dnsConfig?: DnsConfig;
  healthCheckConfig?: HealthCheckConfig;
  healthCheckCustomConfig?: HealthCheckCustomConfig;
  /**
   * The tags to add to the service. Each tag consists of a key and an optional value that you
   * define. Tags keys can be up to 128 characters in length, and tag values can be up to 256
   * characters in length.
   */
  tags?: Tag[];
  /**
   * If present, specifies that the service instances are only discoverable using the
   * DiscoverInstances API operation. No DNS records is registered for the service instances. The
   * only valid value is HTTP.
   */
  type?: TypeCreateServiceRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createServiceRequestSchema: Schema<CreateServiceRequest> = s.object<CreateServiceRequest>(
  {
    name: s.string(),
    namespaceId: s.optional(s.string()),
    creatorRequestId: s.optional(s.string()),
    description: s.optional(s.string()),
    dnsConfig: s.optional(s.lazy(() => dnsConfigSchema)),
    healthCheckConfig: s.optional(s.lazy(() => healthCheckConfigSchema)),
    healthCheckCustomConfig: s.optional(s.lazy(() => healthCheckCustomConfigSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    type: s.optional(s.lazy(() => typeCreateServiceRequestSchema)),
    _keysMap: {
      name: "Name",
      namespaceId: "NamespaceId",
      creatorRequestId: "CreatorRequestId",
      description: "Description",
      dnsConfig: "DnsConfig",
      healthCheckConfig: "HealthCheckConfig",
      healthCheckCustomConfig: "HealthCheckCustomConfig",
      tags: "Tags",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
