import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusOperationSchema, type StatusOperation } from "./status-operation.js";
import {
  typeAwsCloudMapOperationsApiSchema,
  type TypeAwsCloudMapOperationsApi,
} from "./type-aws-cloud-map-operations-api.js";

export type Operation = {
  /** The ID of the operation that you want to get information about. */
  id?: string;
  /**
   * The ID of the Amazon Web Services account that owns the namespace associated with the
   * operation.
   */
  ownerAccount?: string;
  /** The name of the operation that's associated with the specified ID. */
  type?: TypeAwsCloudMapOperationsApi;
  /**
   * The status of the operation. Values include the following: SUBMITTED This is the initial state
   * that occurs immediately after you submit a request. PENDING Cloud Map is performing the
   * operation. SUCCESS The operation succeeded. FAIL The operation failed. For the failure reason,
   * see ErrorMessage.
   */
  status?: StatusOperation;
  /** If the value of Status is FAIL, the reason that the operation failed. */
  errorMessage?: string;
  /**
   * The code associated with ErrorMessage. Values for ErrorCode include the following:
   * ACCESS_DENIED CANNOT_CREATE_HOSTED_ZONE EXPIRED_TOKEN HOSTED_ZONE_NOT_FOUND INTERNAL_FAILURE
   * INVALID_CHANGE_BATCH THROTTLED_REQUEST
   */
  errorCode?: string;
  /**
   * The date and time that the request was submitted, in Unix date/time format and Coordinated
   * Universal Time (UTC). The value of CreateDate is accurate to milliseconds. For example, the
   * value 1516925490.087 represents Friday, January 26, 2018 12:11:30.087 AM.
   */
  createDate?: Date;
  /**
   * The date and time that the value of Status changed to the current value, in Unix date/time
   * format and Coordinated Universal Time (UTC). The value of UpdateDate is accurate to
   * milliseconds. For example, the value 1516925490.087 represents Friday, January 26, 2018
   * 12:11:30.087 AM.
   */
  updateDate?: Date;
  /**
   * The name of the target entity that's associated with the operation: NAMESPACE The namespace ID
   * is returned in the ResourceId property. SERVICE The service ID is returned in the ResourceId
   * property. INSTANCE The instance ID is returned in the ResourceId property.
   */
  targets?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationSchema: Schema<Operation> = s.object<Operation>(
  {
    id: s.optional(s.string()),
    ownerAccount: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAwsCloudMapOperationsApiSchema)),
    status: s.optional(s.lazy(() => statusOperationSchema)),
    errorMessage: s.optional(s.string()),
    errorCode: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    updateDate: s.optional(s.dateTime()),
    targets: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      id: "Id",
      ownerAccount: "OwnerAccount",
      type: "Type",
      status: "Status",
      errorMessage: "ErrorMessage",
      errorCode: "ErrorCode",
      createDate: "CreateDate",
      updateDate: "UpdateDate",
      targets: "Targets",
    },
  },
  { additionalProperties: s.json() },
);
