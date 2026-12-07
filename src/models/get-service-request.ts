import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetServiceRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that you want to get settings for. For
   * services created by consumers in a shared namespace, specify the service ARN. For more
   * information about shared namespaces, see Cross-account Cloud Map namespace sharing in the Cloud
   * Map Developer Guide.
   */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceRequestSchema: Schema<GetServiceRequest> = s.object<GetServiceRequest>(
  {
    id: s.string(),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
