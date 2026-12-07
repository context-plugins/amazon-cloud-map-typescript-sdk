import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePrivateDnsNamespaceResponse = {
  /**
   * A value that you can use to determine whether the request completed successfully. To get the
   * status of the operation, see GetOperation.
   */
  operationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePrivateDnsNamespaceResponseSchema: Schema<UpdatePrivateDnsNamespaceResponse> =
  s.object<UpdatePrivateDnsNamespaceResponse>(
    {
      operationId: s.optional(s.string()),
      _keysMap: {
        operationId: "OperationId",
      },
    },
    { additionalProperties: s.json() },
  );
