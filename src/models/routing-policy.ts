import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The routing policy that you want to apply to all Route 53 DNS records that Cloud Map creates when
 * you register an instance and specify this service. If you want to use this service to register
 * instances that create alias records, specify WEIGHTED for the routing policy. You can specify the
 * following values: MULTIVALUE If you define a health check for the service and the health check is
 * healthy, Route 53 returns the applicable value for up to eight instances. For example, suppose
 * that the service includes configurations for one A record and a health check. You use the service
 * to register 10 ins
 */
export const RoutingPolicy = {
  Multivalue: "MULTIVALUE",
  Weighted: "WEIGHTED",
} as const;
export type RoutingPolicy = (typeof RoutingPolicy)[keyof typeof RoutingPolicy] | (string & {});

export const routingPolicySchema: EnumSchema<RoutingPolicy> = s.enumOf<RoutingPolicy>(RoutingPolicy);
