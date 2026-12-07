import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";

export type GetInstanceResponse = {
  /**
   * The ID of the Amazon Web Services account that created the namespace that contains the service
   * that the instance is associated with. If this isn't your account ID, it's the ID of the account
   * that shared the namespace with your account.
   */
  resourceOwner?: string;
  instance?: Instance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceResponseSchema: Schema<GetInstanceResponse> = s.object<GetInstanceResponse>(
  {
    resourceOwner: s.optional(s.string()),
    instance: s.optional(s.lazy(() => instanceSchema)),
    _keysMap: {
      resourceOwner: "ResourceOwner",
      instance: "Instance",
    },
  },
  { additionalProperties: s.json() },
);
