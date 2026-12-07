import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteServiceAttributesRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service from which the attributes will be deleted.
   * For services created in a namespace shared with your Amazon Web Services account, specify the
   * service ARN. For more information about shared namespaces, see Cross-account Cloud Map
   * namespace sharing in the Cloud Map Developer Guide.
   */
  serviceId: string;
  /** A list of keys corresponding to each attribute that you want to delete. */
  attributes: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteServiceAttributesRequestSchema: Schema<DeleteServiceAttributesRequest> =
  s.object<DeleteServiceAttributesRequest>(
    {
      serviceId: s.string(),
      attributes: s.array(s.string()),
      _keysMap: {
        serviceId: "ServiceId",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
