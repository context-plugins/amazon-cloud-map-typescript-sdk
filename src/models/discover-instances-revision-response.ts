import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiscoverInstancesRevisionResponse = {
  /**
   * The increasing revision associated to the response Instances list. If a new instance is
   * registered or deregistered, the InstancesRevision updates. The health status updates don't
   * update InstancesRevision.
   */
  instancesRevision?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discoverInstancesRevisionResponseSchema: Schema<DiscoverInstancesRevisionResponse> =
  s.object<DiscoverInstancesRevisionResponse>(
    {
      instancesRevision: s.optional(s.int()),
      _keysMap: {
        instancesRevision: "InstancesRevision",
      },
    },
    { additionalProperties: s.json() },
  );
