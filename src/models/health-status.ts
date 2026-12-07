import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The health status of the instances that you want to discover. This parameter is ignored for
 * services that don't have a health check configured, and all instances are returned. HEALTHY
 * Returns healthy instances. UNHEALTHY Returns unhealthy instances. ALL Returns all instances.
 * HEALTHY_OR_ELSE_ALL Returns healthy instances, unless none are reporting a healthy state. In that
 * case, return all instances. This is also called failing open.
 */
export const HealthStatus = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
  All: "ALL",
  HealthyOrElseAll: "HEALTHY_OR_ELSE_ALL",
} as const;
export type HealthStatus = (typeof HealthStatus)[keyof typeof HealthStatus] | (string & {});

export const healthStatusSchema: EnumSchema<HealthStatus> = s.enumOf<HealthStatus>(HealthStatus);
