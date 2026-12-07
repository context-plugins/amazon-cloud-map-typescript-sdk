import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOperationRequest = {
  /** The ID of the operation that you want to get more information about. */
  operationId: string;
  /**
   * The ID of the Amazon Web Services account that owns the namespace associated with the
   * operation, as specified in the namespace ResourceOwner field. For operations associated with
   * namespaces that are shared with your account, you must specify an OwnerAccount.
   */
  ownerAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOperationRequestSchema: Schema<GetOperationRequest> = s.object<GetOperationRequest>(
  {
    operationId: s.string(),
    ownerAccount: s.optional(s.string()),
    _keysMap: {
      operationId: "OperationId",
      ownerAccount: "OwnerAccount",
    },
  },
  { additionalProperties: s.json() },
);
