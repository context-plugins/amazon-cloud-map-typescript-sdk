import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateServiceAttributesRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that you want to update. For services
   * created in a namespace shared with your Amazon Web Services account, specify the service ARN.
   */
  serviceId: string;
  /** A string map that contains attribute key-value pairs. */
  attributes: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateServiceAttributesRequestSchema: Schema<UpdateServiceAttributesRequest> =
  s.object<UpdateServiceAttributesRequest>(
    {
      serviceId: s.string(),
      attributes: s.record(s.string(), s.string()),
      _keysMap: {
        serviceId: "ServiceId",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
