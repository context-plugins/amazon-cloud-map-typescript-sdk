import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteServiceRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that you want to delete. If the namespace
   * associated with the service is shared with your Amazon Web Services account, specify the
   * service ARN. For more information about shared namespaces, see Cross-account Cloud Map
   * namespace sharing.
   */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteServiceRequestSchema: Schema<DeleteServiceRequest> = s.object<DeleteServiceRequest>(
  {
    id: s.string(),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
