import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationFilterSchema, type OperationFilter } from "./operation-filter.js";

export type ListOperationsRequest = {
  /**
   * For the first ListOperations request, omit this value. If the response contains NextToken,
   * submit another ListOperations request to get the next group of results. Specify the value of
   * NextToken from the previous response in the next request. Cloud Map gets MaxResults operations
   * and then filters them based on the specified criteria. It's possible that no operations in the
   * first MaxResults operations matched the specified criteria but that subsequent groups of
   * MaxResults operations do contain operations that match the criteria.
   */
  nextToken?: string;
  /**
   * The maximum number of items that you want Cloud Map to return in the response to a
   * ListOperations request. If you don't specify a value for MaxResults, Cloud Map returns up to
   * 100 operations.
   */
  maxResults?: number;
  /**
   * A complex type that contains specifications for the operations that you want to list, for
   * example, operations that you started between a specified start date and end date. If you
   * specify more than one filter, an operation must match all filters to be returned by
   * ListOperations.
   */
  filters?: OperationFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOperationsRequestSchema: Schema<ListOperationsRequest> = s.object<ListOperationsRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    filters: s.optional(s.array(s.lazy(() => operationFilterSchema))),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
      filters: "Filters",
    },
  },
  { additionalProperties: s.json() },
);
