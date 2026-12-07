import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";
import { nameSchema, type Name } from "./name.js";

export type NamespaceFilter = {
  /**
   * Specify the namespaces that you want to get using one of the following. TYPE: Gets the
   * namespaces of the specified type. NAME: Gets the namespaces with the specified name. HTTP_NAME:
   * Gets the namespaces with the specified HTTP name. RESOURCE_OWNER: Gets the namespaces created
   * by your Amazon Web Services account or by other accounts. This can be used to filter for shared
   * namespaces. For more information about shared namespaces, see Cross-account Cloud Map namespace
   * sharing in the Cloud Map Developer Guide.
   */
  name: Name;
  /**
   * Specify the values that are applicable to the value that you specify for Name. TYPE: Specify
   * HTTP, DNS_PUBLIC, or DNS_PRIVATE. NAME: Specify the name of the namespace, which is found in
   * Namespace.Name. HTTP_NAME: Specify the HTTP name of the namespace, which is found in
   * Namespace.Properties.HttpProperties.HttpName. RESOURCE_OWNER: Specify one of SELF or
   * OTHER_ACCOUNTS. SELF can be used to filter namespaces created by you and OTHER_ACCOUNTS can be
   * used to filter namespaces shared with you that were created by other accounts.
   */
  values: string[];
  /**
   * Specify the operator that you want to use to determine whether a namespace matches the
   * specified value. Valid values for Condition are one of the following. EQ: When you specify EQ
   * for Condition, you can specify only one value. EQ is supported for TYPE, NAME, RESOURCE_OWNER
   * and HTTP_NAME. EQ is the default condition and can be omitted. BEGINS_WITH: When you specify
   * BEGINS_WITH for Condition, you can specify only one value. BEGINS_WITH is supported for TYPE,
   * NAME, and HTTP_NAME.
   */
  condition?: Condition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const namespaceFilterSchema: Schema<NamespaceFilter> = s.object<NamespaceFilter>(
  {
    name: nameSchema,
    values: s.array(s.string()),
    condition: s.optional(s.lazy(() => conditionSchema)),
    _keysMap: {
      name: "Name",
      values: "Values",
      condition: "Condition",
    },
  },
  { additionalProperties: s.json() },
);
