import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSummarySchema, type InstanceSummary } from "./instance-summary.js";

export type ListInstancesResponse = {
  /**
   * The ID of the Amazon Web Services account that created the namespace that contains the
   * specified service. If this isn't your account ID, it's the ID of the account that shared the
   * namespace with your account.
   */
  resourceOwner?: string;
  /** Summary information about the instances that are associated with the specified service. */
  instances?: InstanceSummary[];
  /**
   * If more than MaxResults instances match the specified criteria, you can submit another
   * ListInstances request to get the next group of results. Specify the value of NextToken from the
   * previous response in the next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstancesResponseSchema: Schema<ListInstancesResponse> = s.object<ListInstancesResponse>(
  {
    resourceOwner: s.optional(s.string()),
    instances: s.optional(s.array(s.lazy(() => instanceSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      resourceOwner: "ResourceOwner",
      instances: "Instances",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
