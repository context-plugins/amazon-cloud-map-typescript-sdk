import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetServiceAttributesRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that you want to get attributes for. For
   * services created in a namespace shared with your Amazon Web Services account, specify the
   * service ARN. For more information about shared namespaces, see Cross-account Cloud Map
   * namespace sharing in the Cloud Map Developer Guide.
   */
  serviceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceAttributesRequestSchema: Schema<GetServiceAttributesRequest> =
  s.object<GetServiceAttributesRequest>(
    {
      serviceId: s.string(),
      _keysMap: {
        serviceId: "ServiceId",
      },
    },
    { additionalProperties: s.json() },
  );
