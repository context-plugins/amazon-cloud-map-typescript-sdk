import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the services that you want to get using one of the following. NAMESPACE_ID: Gets the
 * services associated with the specified namespace. RESOURCE_OWNER: Gets the services associated
 * with the namespaces created by your Amazon Web Services account or by other accounts. This can be
 * used to filter for services created in a shared namespace. For more information about shared
 * namespaces, see Cross-account Cloud Map namespace sharing in the Cloud Map Developer Guide.
 */
export const NameAwsCloudMapServicesApi = {
  NamespaceId: "NAMESPACE_ID",
  ResourceOwner: "RESOURCE_OWNER",
} as const;
export type NameAwsCloudMapServicesApi =
  | (typeof NameAwsCloudMapServicesApi)[keyof typeof NameAwsCloudMapServicesApi]
  | (string & {});

export const nameAwsCloudMapServicesApiSchema: EnumSchema<NameAwsCloudMapServicesApi> =
  s.enumOf<NameAwsCloudMapServicesApi>(NameAwsCloudMapServicesApi);
