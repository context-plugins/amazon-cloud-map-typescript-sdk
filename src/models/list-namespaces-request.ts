import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { namespaceFilterSchema, type NamespaceFilter } from "./namespace-filter.js";

export type ListNamespacesRequest = {
  /**
   * For the first ListNamespaces request, omit this value. If the response contains NextToken,
   * submit another ListNamespaces request to get the next group of results. Specify the value of
   * NextToken from the previous response in the next request. Cloud Map gets MaxResults namespaces
   * and then filters them based on the specified criteria. It's possible that no namespaces in the
   * first MaxResults namespaces matched the specified criteria but that subsequent groups of
   * MaxResults namespaces do contain namespaces that match the criteria.
   */
  nextToken?: string;
  /**
   * The maximum number of namespaces that you want Cloud Map to return in the response to a
   * ListNamespaces request. If you don't specify a value for MaxResults, Cloud Map returns up to
   * 100 namespaces.
   */
  maxResults?: number;
  /**
   * A complex type that contains specifications for the namespaces that you want to list. If you
   * specify more than one filter, a namespace must match all filters to be returned by
   * ListNamespaces.
   */
  filters?: NamespaceFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNamespacesRequestSchema: Schema<ListNamespacesRequest> = s.object<ListNamespacesRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    filters: s.optional(s.array(s.lazy(() => namespaceFilterSchema))),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
      filters: "Filters",
    },
  },
  { additionalProperties: s.json() },
);
