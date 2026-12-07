import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsConfigSchema, type DnsConfig } from "./dns-config.js";
import { healthCheckConfigSchema, type HealthCheckConfig } from "./health-check-config.js";
import { healthCheckCustomConfigSchema, type HealthCheckCustomConfig } from "./health-check-custom-config.js";
import { typeHttpSchema, type TypeHttp } from "./type-http.js";

export type Service = {
  /** The ID that Cloud Map assigned to the service when you created it. */
  id?: string;
  /** The Amazon Resource Name (ARN) that Cloud Map assigns to the service when you create it. */
  arn?: string;
  /**
   * The ID of the Amazon Web Services account that created the namespace with which the service is
   * associated. If this isn't your account ID, it is the ID of the account that shared the
   * namespace with your account. For more information about shared namespaces, see Cross-account
   * Cloud Map namespace sharing in the Cloud Map Developer Guide.
   */
  resourceOwner?: string;
  /** The name of the service. */
  name?: string;
  /** The ID of the namespace that was used to create the service. */
  namespaceId?: string;
  /** The description of the service. */
  description?: string;
  /**
   * The number of instances that are currently associated with the service. Instances that were
   * previously associated with the service but that are deleted aren't included in the count. The
   * count might not reflect pending registrations and deregistrations.
   */
  instanceCount?: number;
  dnsConfig?: DnsConfig;
  /**
   * Describes the systems that can be used to discover the service instances. DNS_HTTP The service
   * instances can be discovered using either DNS queries or the DiscoverInstances API operation.
   * HTTP The service instances can only be discovered using the DiscoverInstances API operation.
   * DNS Reserved.
   */
  type?: TypeHttp;
  healthCheckConfig?: HealthCheckConfig;
  healthCheckCustomConfig?: HealthCheckCustomConfig;
  /**
   * The date and time that the service was created, in Unix format and Coordinated Universal Time
   * (UTC). The value of CreateDate is accurate to milliseconds. For example, the value
   * 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.
   */
  createDate?: Date;
  /**
   * A unique string that identifies the request and that allows failed requests to be retried
   * without the risk of running the operation twice. CreatorRequestId can be any unique string (for
   * example, a date/timestamp).
   */
  creatorRequestId?: string;
  /**
   * The ID of the Amazon Web Services account that created the service. If this isn't your account
   * ID, it is the ID of account of the namespace owner or of another account with which the
   * namespace has been shared. For more information about shared namespaces, see Cross-account
   * Cloud Map namespace sharing in the Cloud Map Developer Guide.
   */
  createdByAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSchema: Schema<Service> = s.object<Service>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    resourceOwner: s.optional(s.string()),
    name: s.optional(s.string()),
    namespaceId: s.optional(s.string()),
    description: s.optional(s.string()),
    instanceCount: s.optional(s.int()),
    dnsConfig: s.optional(s.lazy(() => dnsConfigSchema)),
    type: s.optional(s.lazy(() => typeHttpSchema)),
    healthCheckConfig: s.optional(s.lazy(() => healthCheckConfigSchema)),
    healthCheckCustomConfig: s.optional(s.lazy(() => healthCheckCustomConfigSchema)),
    createDate: s.optional(s.dateTime()),
    creatorRequestId: s.optional(s.string()),
    createdByAccount: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      resourceOwner: "ResourceOwner",
      name: "Name",
      namespaceId: "NamespaceId",
      description: "Description",
      instanceCount: "InstanceCount",
      dnsConfig: "DnsConfig",
      type: "Type",
      healthCheckConfig: "HealthCheckConfig",
      healthCheckCustomConfig: "HealthCheckCustomConfig",
      createDate: "CreateDate",
      creatorRequestId: "CreatorRequestId",
      createdByAccount: "CreatedByAccount",
    },
  },
  { additionalProperties: s.json() },
);
