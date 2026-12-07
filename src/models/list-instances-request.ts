import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListInstancesRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that you want to list instances for. For
   * services created in a shared namespace, specify the service ARN. For more information about
   * shared namespaces, see Cross-account Cloud Map namespace sharing in the Cloud Map Developer
   * Guide.
   */
  serviceId: string;
  /**
   * For the first ListInstances request, omit this value. If more than MaxResults instances match
   * the specified criteria, you can submit another ListInstances request to get the next group of
   * results. Specify the value of NextToken from the previous response in the next request.
   */
  nextToken?: string;
  /**
   * The maximum number of instances that you want Cloud Map to return in the response to a
   * ListInstances request. If you don't specify a value for MaxResults, Cloud Map returns up to 100
   * instances.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstancesRequestSchema: Schema<ListInstancesRequest> = s.object<ListInstancesRequest>(
  {
    serviceId: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      serviceId: "ServiceId",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
