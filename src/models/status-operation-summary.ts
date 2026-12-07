import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the operation. Values include the following: SUBMITTED: This is the initial state
 * immediately after you submit a request. PENDING: Cloud Map is performing the operation. SUCCESS:
 * The operation succeeded. FAIL: The operation failed. For the failure reason, see ErrorMessage.
 */
export const StatusOperationSummary = {
  Submitted: "SUBMITTED",
  Pending: "PENDING",
  Success: "SUCCESS",
  Fail: "FAIL",
} as const;
export type StatusOperationSummary =
  | (typeof StatusOperationSummary)[keyof typeof StatusOperationSummary]
  | (string & {});

export const statusOperationSummarySchema: EnumSchema<StatusOperationSummary> =
  s.enumOf<StatusOperationSummary>(StatusOperationSummary);
