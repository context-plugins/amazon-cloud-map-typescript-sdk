import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If present, specifies that the service instances are only discoverable using the
 * DiscoverInstances API operation. No DNS records is registered for the service instances. The only
 * valid value is HTTP.
 */
export const TypeCreateServiceRequest = {
  Http: "HTTP",
} as const;
export type TypeCreateServiceRequest =
  | (typeof TypeCreateServiceRequest)[keyof typeof TypeCreateServiceRequest]
  | (string & {});

export const typeCreateServiceRequestSchema: EnumSchema<TypeCreateServiceRequest> =
  s.enumOf<TypeCreateServiceRequest>(TypeCreateServiceRequest);
