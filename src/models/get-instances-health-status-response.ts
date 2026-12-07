import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type GetInstancesHealthStatusResponse = {
  /**
   * A complex type that contains the IDs and the health status of the instances that you specified
   * in the GetInstancesHealthStatus request.
   */
  status?: Record<string, Status>;
  /**
   * If more than MaxResults instances match the specified criteria, you can submit another
   * GetInstancesHealthStatus request to get the next group of results. Specify the value of
   * NextToken from the previous response in the next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstancesHealthStatusResponseSchema: Schema<GetInstancesHealthStatusResponse> =
  s.object<GetInstancesHealthStatusResponse>(
    {
      status: s.optional(
        s.record(
          s.string(),
          s.lazy(() => statusSchema),
        ),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        status: "Status",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
