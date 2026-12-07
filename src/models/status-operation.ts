import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the operation. Values include the following: SUBMITTED This is the initial state
 * that occurs immediately after you submit a request. PENDING Cloud Map is performing the
 * operation. SUCCESS The operation succeeded. FAIL The operation failed. For the failure reason,
 * see ErrorMessage.
 */
export const StatusOperation = {
  Submitted: "SUBMITTED",
  Pending: "PENDING",
  Success: "SUCCESS",
  Fail: "FAIL",
} as const;
export type StatusOperation = (typeof StatusOperation)[keyof typeof StatusOperation] | (string & {});

export const statusOperationSchema: EnumSchema<StatusOperation> = s.enumOf<StatusOperation>(StatusOperation);
