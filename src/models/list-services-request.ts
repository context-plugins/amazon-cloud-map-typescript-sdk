import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceFilterSchema, type ServiceFilter } from "./service-filter.js";

export type ListServicesRequest = {
  /**
   * For the first ListServices request, omit this value. If the response contains NextToken, submit
   * another ListServices request to get the next group of results. Specify the value of NextToken
   * from the previous response in the next request. Cloud Map gets MaxResults services and then
   * filters them based on the specified criteria. It's possible that no services in the first
   * MaxResults services matched the specified criteria but that subsequent groups of MaxResults
   * services do contain services that match the criteria.
   */
  nextToken?: string;
  /**
   * The maximum number of services that you want Cloud Map to return in the response to a
   * ListServices request. If you don't specify a value for MaxResults, Cloud Map returns up to 100
   * services.
   */
  maxResults?: number;
  /**
   * A complex type that contains specifications for the namespaces that you want to list services
   * for. If you specify more than one filter, an operation must match all filters to be returned by
   * ListServices.
   */
  filters?: ServiceFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServicesRequestSchema: Schema<ListServicesRequest> = s.object<ListServicesRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    filters: s.optional(s.array(s.lazy(() => serviceFilterSchema))),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
      filters: "Filters",
    },
  },
  { additionalProperties: s.json() },
);
