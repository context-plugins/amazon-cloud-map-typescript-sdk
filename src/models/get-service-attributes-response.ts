import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceAttributesSchema, type ServiceAttributes } from "./service-attributes.js";

export type GetServiceAttributesResponse = {
  serviceAttributes?: ServiceAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceAttributesResponseSchema: Schema<GetServiceAttributesResponse> =
  s.object<GetServiceAttributesResponse>(
    {
      serviceAttributes: s.optional(s.lazy(() => serviceAttributesSchema)),
      _keysMap: {
        serviceAttributes: "ServiceAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
