import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namespaceSummarySchema, type NamespaceSummary } from "./namespace-summary.js";

export type ListNamespacesResponse = {
  /**
   * An array that contains one NamespaceSummary object for each namespace that matches the
   * specified filter criteria.
   */
  namespaces?: NamespaceSummary[];
  /**
   * If the response contains NextToken, submit another ListNamespaces request to get the next group
   * of results. Specify the value of NextToken from the previous response in the next request.
   * Cloud Map gets MaxResults namespaces and then filters them based on the specified criteria.
   * It's possible that no namespaces in the first MaxResults namespaces matched the specified
   * criteria but that subsequent groups of MaxResults namespaces do contain namespaces that match
   * the criteria.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNamespacesResponseSchema: Schema<ListNamespacesResponse> = s.object<ListNamespacesResponse>(
  {
    namespaces: s.optional(s.array(s.lazy(() => namespaceSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      namespaces: "Namespaces",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
