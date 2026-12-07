import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceSchema, type Service } from "./service.js";

export type GetServiceResponse = {
  service?: Service;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceResponseSchema: Schema<GetServiceResponse> = s.object<GetServiceResponse>(
  {
    service: s.optional(s.lazy(() => serviceSchema)),
    _keysMap: {
      service: "Service",
    },
  },
  { additionalProperties: s.json() },
);
