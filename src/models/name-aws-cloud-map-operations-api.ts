import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the operations that you want to get: NAMESPACE_ID: Gets operations related to specified
 * namespaces. SERVICE_ID: Gets operations related to specified services. STATUS: Gets operations
 * based on the status of the operations: SUBMITTED, PENDING, SUCCEED, or FAIL. TYPE: Gets specified
 * types of operation. UPDATE_DATE: Gets operations that changed status during a specified date/time
 * range.
 */
export const NameAwsCloudMapOperationsApi = {
  NamespaceId: "NAMESPACE_ID",
  ServiceId: "SERVICE_ID",
  Status: "STATUS",
  Type: "TYPE",
  UpdateDate: "UPDATE_DATE",
} as const;
export type NameAwsCloudMapOperationsApi =
  | (typeof NameAwsCloudMapOperationsApi)[keyof typeof NameAwsCloudMapOperationsApi]
  | (string & {});

export const nameAwsCloudMapOperationsApiSchema: EnumSchema<NameAwsCloudMapOperationsApi> =
  s.enumOf<NameAwsCloudMapOperationsApi>(NameAwsCloudMapOperationsApi);
