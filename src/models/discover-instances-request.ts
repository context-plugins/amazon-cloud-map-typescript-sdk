import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthStatusSchema, type HealthStatus } from "./health-status.js";

export type DiscoverInstancesRequest = {
  /**
   * The HttpName name of the namespace. The HttpName is found in the HttpProperties member of the
   * Properties member of the namespace. In most cases, Name and HttpName match. However, if you
   * reuse Name for namespace creation, a generated hash is added to HttpName to distinguish the
   * two.
   */
  namespaceName: string;
  /** The name of the service that you specified when you registered the instance. */
  serviceName: string;
  /**
   * The maximum number of instances that you want Cloud Map to return in the response to a
   * DiscoverInstances request. If you don't specify a value for MaxResults, Cloud Map returns up to
   * 100 instances.
   */
  maxResults?: number;
  /**
   * Filters to scope the results based on custom attributes for the instance (for example,
   * {version=v1, az=1a}). Only instances that match all the specified key-value pairs are returned.
   */
  queryParameters?: Record<string, string>;
  /**
   * Opportunistic filters to scope the results based on custom attributes. If there are instances
   * that match both the filters specified in both the QueryParameters parameter and this parameter,
   * all of these instances are returned. Otherwise, the filters are ignored, and only instances
   * that match the filters that are specified in the QueryParameters parameter are returned.
   */
  optionalParameters?: Record<string, string>;
  /**
   * The health status of the instances that you want to discover. This parameter is ignored for
   * services that don't have a health check configured, and all instances are returned. HEALTHY
   * Returns healthy instances. UNHEALTHY Returns unhealthy instances. ALL Returns all instances.
   * HEALTHY_OR_ELSE_ALL Returns healthy instances, unless none are reporting a healthy state. In
   * that case, return all instances. This is also called failing open.
   */
  healthStatus?: HealthStatus;
  /**
   * The ID of the Amazon Web Services account that owns the namespace associated with the instance,
   * as specified in the namespace ResourceOwner field. For instances associated with namespaces
   * that are shared with your account, you must specify an OwnerAccount.
   */
  ownerAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discoverInstancesRequestSchema: Schema<DiscoverInstancesRequest> =
  s.object<DiscoverInstancesRequest>(
    {
      namespaceName: s.string(),
      serviceName: s.string(),
      maxResults: s.optional(s.int()),
      queryParameters: s.optional(s.record(s.string(), s.string())),
      optionalParameters: s.optional(s.record(s.string(), s.string())),
      healthStatus: s.optional(s.lazy(() => healthStatusSchema)),
      ownerAccount: s.optional(s.string()),
      _keysMap: {
        namespaceName: "NamespaceName",
        serviceName: "ServiceName",
        maxResults: "MaxResults",
        queryParameters: "QueryParameters",
        optionalParameters: "OptionalParameters",
        healthStatus: "HealthStatus",
        ownerAccount: "OwnerAccount",
      },
    },
    { additionalProperties: s.json() },
  );
