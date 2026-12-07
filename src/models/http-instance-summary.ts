import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  healthStatusHttpInstanceSummarySchema,
  type HealthStatusHttpInstanceSummary,
} from "./health-status-http-instance-summary.js";

export type HttpInstanceSummary = {
  /** The ID of an instance that matches the values that you specified in the request. */
  instanceId?: string;
  /**
   * The HttpName name of the namespace. It's found in the HttpProperties member of the Properties
   * member of the namespace.
   */
  namespaceName?: string;
  /** The name of the service that you specified when you registered the instance. */
  serviceName?: string;
  /**
   * If you configured health checking in the service, the current health status of the service
   * instance.
   */
  healthStatus?: HealthStatusHttpInstanceSummary;
  /**
   * If you included any attributes when you registered the instance, the values of those
   * attributes.
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpInstanceSummarySchema: Schema<HttpInstanceSummary> = s.object<HttpInstanceSummary>(
  {
    instanceId: s.optional(s.string()),
    namespaceName: s.optional(s.string()),
    serviceName: s.optional(s.string()),
    healthStatus: s.optional(s.lazy(() => healthStatusHttpInstanceSummarySchema)),
    attributes: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      instanceId: "InstanceId",
      namespaceName: "NamespaceName",
      serviceName: "ServiceName",
      healthStatus: "HealthStatus",
      attributes: "Attributes",
    },
  },
  { additionalProperties: s.json() },
);
