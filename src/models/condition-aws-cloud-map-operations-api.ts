import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator that you want to use to determine whether an operation matches the specified value.
 * Valid values for condition include: EQ: When you specify EQ for the condition, you can specify
 * only one value. EQ is supported for NAMESPACE_ID, SERVICE_ID, STATUS, and TYPE. EQ is the default
 * condition and can be omitted. IN: When you specify IN for the condition, you can specify a list
 * of one or more values. IN is supported for STATUS and TYPE. An operation must match one of the
 * specified values to be returned in the response. BETWEEN: Specify a start date and an end date in
 * Unix date/time format
 */
export const ConditionAwsCloudMapOperationsApi = {
  Eq: "EQ",
  In: "IN",
  Between: "BETWEEN",
  BeginsWith: "BEGINS_WITH",
} as const;
export type ConditionAwsCloudMapOperationsApi =
  | (typeof ConditionAwsCloudMapOperationsApi)[keyof typeof ConditionAwsCloudMapOperationsApi]
  | (string & {});

export const conditionAwsCloudMapOperationsApiSchema: EnumSchema<ConditionAwsCloudMapOperationsApi> =
  s.enumOf<ConditionAwsCloudMapOperationsApi>(ConditionAwsCloudMapOperationsApi);
