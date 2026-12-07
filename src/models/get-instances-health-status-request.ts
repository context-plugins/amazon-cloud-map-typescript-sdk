import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstancesHealthStatusRequest = {
  /**
   * The ID or Amazon Resource Name (ARN) of the service that the instance is associated with. For
   * services created in a shared namespace, specify the service ARN. For more information about
   * shared namespaces, see Cross-account Cloud Map namespace sharing in the Cloud Map Developer
   * Guide.
   */
  serviceId: string;
  /**
   * An array that contains the IDs of all the instances that you want to get the health status for.
   * If you omit Instances, Cloud Map returns the health status for all the instances that are
   * associated with the specified service. To get the IDs for the instances that you've registered
   * by using a specified service, submit a ListInstances request.
   */
  instances?: string[];
  /**
   * The maximum number of instances that you want Cloud Map to return in the response to a
   * GetInstancesHealthStatus request. If you don't specify a value for MaxResults, Cloud Map
   * returns up to 100 instances.
   */
  maxResults?: number;
  /**
   * For the first GetInstancesHealthStatus request, omit this value. If more than MaxResults
   * instances match the specified criteria, you can submit another GetInstancesHealthStatus request
   * to get the next group of results. Specify the value of NextToken from the previous response in
   * the next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstancesHealthStatusRequestSchema: Schema<GetInstancesHealthStatusRequest> =
  s.object<GetInstancesHealthStatusRequest>(
    {
      serviceId: s.string(),
      instances: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        serviceId: "ServiceId",
        instances: "Instances",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
