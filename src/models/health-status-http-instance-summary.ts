import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you configured health checking in the service, the current health status of the service
 * instance.
 */
export const HealthStatusHttpInstanceSummary = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
  Unknown: "UNKNOWN",
} as const;
export type HealthStatusHttpInstanceSummary =
  | (typeof HealthStatusHttpInstanceSummary)[keyof typeof HealthStatusHttpInstanceSummary]
  | (string & {});

export const healthStatusHttpInstanceSummarySchema: EnumSchema<HealthStatusHttpInstanceSummary> =
  s.enumOf<HealthStatusHttpInstanceSummary>(HealthStatusHttpInstanceSummary);
