import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HealthCheckCustomConfig = {
  /**
   * This parameter is no longer supported and is always set to 1. Cloud Map waits for approximately
   * 30 seconds after receiving an UpdateInstanceCustomHealthStatus request before changing the
   * status of the service instance. The number of 30-second intervals that you want Cloud Map to
   * wait after receiving an UpdateInstanceCustomHealthStatus request before it changes the health
   * status of a service instance. Sending a second or subsequent UpdateInstanceCustomHealthStatus
   * request with the same value before 30 seconds has passed doesn't accelerate the change. Cloud
   * Map still waits 30 seconds after the f
   */
  failureThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthCheckCustomConfigSchema: Schema<HealthCheckCustomConfig> =
  s.object<HealthCheckCustomConfig>(
    {
      failureThreshold: s.optional(s.int()),
      _keysMap: {
        failureThreshold: "FailureThreshold",
      },
    },
    { additionalProperties: s.json() },
  );
