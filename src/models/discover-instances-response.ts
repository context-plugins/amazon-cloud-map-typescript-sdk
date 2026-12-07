import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpInstanceSummarySchema, type HttpInstanceSummary } from "./http-instance-summary.js";

export type DiscoverInstancesResponse = {
  /** A complex type that contains one HttpInstanceSummary for each registered instance. */
  instances?: HttpInstanceSummary[];
  /**
   * The increasing revision associated to the response Instances list. If a new instance is
   * registered or deregistered, the InstancesRevision updates. The health status updates don't
   * update InstancesRevision.
   */
  instancesRevision?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discoverInstancesResponseSchema: Schema<DiscoverInstancesResponse> =
  s.object<DiscoverInstancesResponse>(
    {
      instances: s.optional(s.array(s.lazy(() => httpInstanceSummarySchema))),
      instancesRevision: s.optional(s.int()),
      _keysMap: {
        instances: "Instances",
        instancesRevision: "InstancesRevision",
      },
    },
    { additionalProperties: s.json() },
  );
