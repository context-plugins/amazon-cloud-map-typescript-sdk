import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the namespaces that you want to get using one of the following. TYPE: Gets the namespaces
 * of the specified type. NAME: Gets the namespaces with the specified name. HTTP_NAME: Gets the
 * namespaces with the specified HTTP name. RESOURCE_OWNER: Gets the namespaces created by your
 * Amazon Web Services account or by other accounts. This can be used to filter for shared
 * namespaces. For more information about shared namespaces, see Cross-account Cloud Map namespace
 * sharing in the Cloud Map Developer Guide.
 */
export const Name = {
  Type: "TYPE",
  Name: "NAME",
  HttpName: "HTTP_NAME",
  ResourceOwner: "RESOURCE_OWNER",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
