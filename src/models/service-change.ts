import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsConfigChangeSchema, type DnsConfigChange } from "./dns-config-change.js";
import { healthCheckConfigSchema, type HealthCheckConfig } from "./health-check-config.js";

export type ServiceChange = {
  /** A description for the service. */
  description?: string;
  dnsConfig?: DnsConfigChange;
  healthCheckConfig?: HealthCheckConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceChangeSchema: Schema<ServiceChange> = s.object<ServiceChange>(
  {
    description: s.optional(s.string()),
    dnsConfig: s.optional(s.lazy(() => dnsConfigChangeSchema)),
    healthCheckConfig: s.optional(s.lazy(() => healthCheckConfigSchema)),
    _keysMap: {
      description: "Description",
      dnsConfig: "DnsConfig",
      healthCheckConfig: "HealthCheckConfig",
    },
  },
  { additionalProperties: s.json() },
);
