import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsConfigSchema, type DnsConfig } from "./dns-config.js";
import { healthCheckConfigSchema, type HealthCheckConfig } from "./health-check-config.js";
import { healthCheckCustomConfigSchema, type HealthCheckCustomConfig } from "./health-check-custom-config.js";
import { typeHttpSchema, type TypeHttp } from "./type-http.js";

export type ServiceSummary = {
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
  /**
   * Describes the systems that can be used to discover the service instances. DNS_HTTP The service
   * instances can be discovered using either DNS queries or the DiscoverInstances API operation.
   * HTTP The service instances can only be discovered using the DiscoverInstances API operation.
   * DNS Reserved.
   */
  type?: TypeHttp;
  /** The description that you specify when you create the service. */
  description?: string;
  /**
   * The number of instances that are currently associated with the service. Instances that were
   * previously associated with the service but that are deleted aren't included in the count. The
   * count might not reflect pending registrations and deregistrations.
   */
  instanceCount?: number;
  dnsConfig?: DnsConfig;
  healthCheckConfig?: HealthCheckConfig;
  healthCheckCustomConfig?: HealthCheckCustomConfig;
  /** The date and time that the service was created. */
  createDate?: Date;
  /**
   * The ID of the Amazon Web Services account that created the service. If this isn't your account
   * ID, it is the account ID of the namespace owner or of another account with which the namespace
   * has been shared. For more information about shared namespaces, see Cross-account Cloud Map
   * namespace sharing in the Cloud Map Developer Guide.
   */
  createdByAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSummarySchema: Schema<ServiceSummary> = s.object<ServiceSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    resourceOwner: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeHttpSchema)),
    description: s.optional(s.string()),
    instanceCount: s.optional(s.int()),
    dnsConfig: s.optional(s.lazy(() => dnsConfigSchema)),
    healthCheckConfig: s.optional(s.lazy(() => healthCheckConfigSchema)),
    healthCheckCustomConfig: s.optional(s.lazy(() => healthCheckCustomConfigSchema)),
    createDate: s.optional(s.dateTime()),
    createdByAccount: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      resourceOwner: "ResourceOwner",
      name: "Name",
      type: "Type",
      description: "Description",
      instanceCount: "InstanceCount",
      dnsConfig: "DnsConfig",
      healthCheckConfig: "HealthCheckConfig",
      healthCheckCustomConfig: "HealthCheckCustomConfig",
      createDate: "CreateDate",
      createdByAccount: "CreatedByAccount",
    },
  },
  { additionalProperties: s.json() },
);
