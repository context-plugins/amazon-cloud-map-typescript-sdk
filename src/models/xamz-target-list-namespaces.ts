import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListNamespaces = {
  Route53AutoNamingV20170314ListNamespaces: "Route53AutoNaming_v20170314.ListNamespaces",
} as const;
export type XAmzTargetListNamespaces =
  | (typeof XAmzTargetListNamespaces)[keyof typeof XAmzTargetListNamespaces]
  | (string & {});

export const xAmzTargetListNamespacesSchema: EnumSchema<XAmzTargetListNamespaces> =
  s.enumOf<XAmzTargetListNamespaces>(XAmzTargetListNamespaces);
