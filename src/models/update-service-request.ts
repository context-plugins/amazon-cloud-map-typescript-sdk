import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceChangeSchema, type ServiceChange } from "./service-change.js";

export type UpdateServiceRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that you want to update. If the namespace
   * associated with the service is shared with your Amazon Web Services account, specify the
   * service ARN. For more information about shared namespaces, see Cross-account Cloud Map
   * namespace sharing in the Cloud Map Developer Guide
   */
  id: string;
  service: ServiceChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateServiceRequestSchema: Schema<UpdateServiceRequest> = s.object<UpdateServiceRequest>(
  {
    id: s.string(),
    service: serviceChangeSchema,
    _keysMap: {
      id: "Id",
      service: "Service",
    },
  },
  { additionalProperties: s.json() },
);
