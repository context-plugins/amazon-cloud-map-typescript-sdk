import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the namespace, either public or private. */
export const TypeNamespaceSummary = {
  DnsPublic: "DNS_PUBLIC",
  DnsPrivate: "DNS_PRIVATE",
  Http: "HTTP",
} as const;
export type TypeNamespaceSummary =
  | (typeof TypeNamespaceSummary)[keyof typeof TypeNamespaceSummary]
  | (string & {});

export const typeNamespaceSummarySchema: EnumSchema<TypeNamespaceSummary> =
  s.enumOf<TypeNamespaceSummary>(TypeNamespaceSummary);
