import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type GetOperationResponse = {
  operation?: Operation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOperationResponseSchema: Schema<GetOperationResponse> = s.object<GetOperationResponse>(
  {
    operation: s.optional(s.lazy(() => operationSchema)),
    _keysMap: {
      operation: "Operation",
    },
  },
  { additionalProperties: s.json() },
);
