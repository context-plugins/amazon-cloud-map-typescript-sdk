import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSummarySchema, type OperationSummary } from "./operation-summary.js";

export type ListOperationsResponse = {
  /** Summary information about the operations that match the specified criteria. */
  operations?: OperationSummary[];
  /**
   * If the response contains NextToken, submit another ListOperations request to get the next group
   * of results. Specify the value of NextToken from the previous response in the next request.
   * Cloud Map gets MaxResults operations and then filters them based on the specified criteria.
   * It's possible that no operations in the first MaxResults operations matched the specified
   * criteria but that subsequent groups of MaxResults operations do contain operations that match
   * the criteria.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOperationsResponseSchema: Schema<ListOperationsResponse> = s.object<ListOperationsResponse>(
  {
    operations: s.optional(s.array(s.lazy(() => operationSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      operations: "Operations",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
