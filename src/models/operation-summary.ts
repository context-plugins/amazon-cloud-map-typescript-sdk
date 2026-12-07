import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusOperationSummarySchema, type StatusOperationSummary } from "./status-operation-summary.js";

export type OperationSummary = {
  /** The ID for an operation. */
  id?: string;
  /**
   * The status of the operation. Values include the following: SUBMITTED: This is the initial state
   * immediately after you submit a request. PENDING: Cloud Map is performing the operation.
   * SUCCESS: The operation succeeded. FAIL: The operation failed. For the failure reason, see
   * ErrorMessage.
   */
  status?: StatusOperationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationSummarySchema: Schema<OperationSummary> = s.object<OperationSummary>(
  {
    id: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusOperationSummarySchema)),
    _keysMap: {
      id: "Id",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
