import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the operation that's associated with the specified ID. */
export const TypeAwsCloudMapOperationsApi = {
  CreateNamespace: "CREATE_NAMESPACE",
  DeleteNamespace: "DELETE_NAMESPACE",
  UpdateNamespace: "UPDATE_NAMESPACE",
  UpdateService: "UPDATE_SERVICE",
  RegisterInstance: "REGISTER_INSTANCE",
  DeregisterInstance: "DEREGISTER_INSTANCE",
} as const;
export type TypeAwsCloudMapOperationsApi =
  | (typeof TypeAwsCloudMapOperationsApi)[keyof typeof TypeAwsCloudMapOperationsApi]
  | (string & {});

export const typeAwsCloudMapOperationsApiSchema: EnumSchema<TypeAwsCloudMapOperationsApi> =
  s.enumOf<TypeAwsCloudMapOperationsApi>(TypeAwsCloudMapOperationsApi);
