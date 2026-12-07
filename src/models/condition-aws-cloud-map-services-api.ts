import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator that you want to use to determine whether a service is returned by ListServices.
 * Valid values for Condition include the following: EQ: When you specify EQ, specify one value. EQ
 * is the default condition and can be omitted.
 */
export const ConditionAwsCloudMapServicesApi = {
  Eq: "EQ",
  In: "IN",
  Between: "BETWEEN",
  BeginsWith: "BEGINS_WITH",
} as const;
export type ConditionAwsCloudMapServicesApi =
  | (typeof ConditionAwsCloudMapServicesApi)[keyof typeof ConditionAwsCloudMapServicesApi]
  | (string & {});

export const conditionAwsCloudMapServicesApiSchema: EnumSchema<ConditionAwsCloudMapServicesApi> =
  s.enumOf<ConditionAwsCloudMapServicesApi>(ConditionAwsCloudMapServicesApi);
