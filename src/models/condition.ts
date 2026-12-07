import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the operator that you want to use to determine whether a namespace matches the specified
 * value. Valid values for Condition are one of the following. EQ: When you specify EQ for
 * Condition, you can specify only one value. EQ is supported for TYPE, NAME, RESOURCE_OWNER and
 * HTTP_NAME. EQ is the default condition and can be omitted. BEGINS_WITH: When you specify
 * BEGINS_WITH for Condition, you can specify only one value. BEGINS_WITH is supported for TYPE,
 * NAME, and HTTP_NAME.
 */
export const Condition = {
  Eq: "EQ",
  In: "IN",
  Between: "BETWEEN",
  BeginsWith: "BEGINS_WITH",
} as const;
export type Condition = (typeof Condition)[keyof typeof Condition] | (string & {});

export const conditionSchema: EnumSchema<Condition> = s.enumOf<Condition>(Condition);
