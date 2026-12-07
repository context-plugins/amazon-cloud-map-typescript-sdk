import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceSummarySchema, type ServiceSummary } from "./service-summary.js";

export type ListServicesResponse = {
  /**
   * An array that contains one ServiceSummary object for each service that matches the specified
   * filter criteria.
   */
  services?: ServiceSummary[];
  /**
   * If the response contains NextToken, submit another ListServices request to get the next group
   * of results. Specify the value of NextToken from the previous response in the next request.
   * Cloud Map gets MaxResults services and then filters them based on the specified criteria. It's
   * possible that no services in the first MaxResults services matched the specified criteria but
   * that subsequent groups of MaxResults services do contain services that match the criteria.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServicesResponseSchema: Schema<ListServicesResponse> = s.object<ListServicesResponse>(
  {
    services: s.optional(s.array(s.lazy(() => serviceSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      services: "Services",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
