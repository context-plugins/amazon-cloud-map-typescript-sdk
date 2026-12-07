import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeHealthCheckConfigSchema, type TypeHealthCheckConfig } from "./type-health-check-config.js";

export type HealthCheckConfig = {
  /**
   * The type of health check that you want to create, which indicates how Route 53 determines
   * whether an endpoint is healthy. You can't change the value of Type after you create a health
   * check. You can create the following types of health checks: HTTP: Route 53 tries to establish a
   * TCP connection. If successful, Route 53 submits an HTTP request and waits for an HTTP status
   * code of 200 or greater and less than 400. HTTPS: Route 53 tries to establish a TCP connection.
   * If successful, Route 53 submits an HTTPS request and waits for an HTTP status code of 200 or
   * greater and less than 400. If you specif
   */
  type: TypeHealthCheckConfig;
  /**
   * The path that you want Route 53 to request when performing health checks. The path can be any
   * value that your endpoint returns an HTTP status code of a 2xx or 3xx format for when the
   * endpoint is healthy. An example file is /docs/route53-health-check.html. Route 53 automatically
   * adds the DNS name for the service. If you don't specify a value for ResourcePath, the default
   * value is /. If you specify TCP for Type, you must not specify a value for ResourcePath.
   */
  resourcePath?: string;
  /**
   * The number of consecutive health checks that an endpoint must pass or fail for Route 53 to
   * change the current status of the endpoint from unhealthy to healthy or the other way around.
   * For more information, see How Route 53 Determines Whether an Endpoint Is Healthy in the Route
   * 53 Developer Guide.
   */
  failureThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthCheckConfigSchema: Schema<HealthCheckConfig> = s.object<HealthCheckConfig>(
  {
    type: typeHealthCheckConfigSchema,
    resourcePath: s.optional(s.string()),
    failureThreshold: s.optional(s.int()),
    _keysMap: {
      type: "Type",
      resourcePath: "ResourcePath",
      failureThreshold: "FailureThreshold",
    },
  },
  { additionalProperties: s.json() },
);
