import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionAwsCloudMapServicesApiSchema,
  type ConditionAwsCloudMapServicesApi,
} from "./condition-aws-cloud-map-services-api.js";
import {
  nameAwsCloudMapServicesApiSchema,
  type NameAwsCloudMapServicesApi,
} from "./name-aws-cloud-map-services-api.js";

export type ServiceFilter = {
  /**
   * Specify the services that you want to get using one of the following. NAMESPACE_ID: Gets the
   * services associated with the specified namespace. RESOURCE_OWNER: Gets the services associated
   * with the namespaces created by your Amazon Web Services account or by other accounts. This can
   * be used to filter for services created in a shared namespace. For more information about shared
   * namespaces, see Cross-account Cloud Map namespace sharing in the Cloud Map Developer Guide.
   */
  name: NameAwsCloudMapServicesApi;
  /**
   * The values that are applicable to the value that you specify for Condition to filter the list
   * of services. NAMESPACE_ID: Specify one namespace ID or ARN. Specify the namespace ARN for
   * namespaces that are shared with your Amazon Web Services account. RESOURCE_OWNER: Specify one
   * of SELF or OTHER_ACCOUNTS. SELF can be used to filter services associated with namespaces
   * created by you and OTHER_ACCOUNTS can be used to filter services associated with namespaces
   * that were shared with you.
   */
  values: string[];
  /**
   * The operator that you want to use to determine whether a service is returned by ListServices.
   * Valid values for Condition include the following: EQ: When you specify EQ, specify one value.
   * EQ is the default condition and can be omitted.
   */
  condition?: ConditionAwsCloudMapServicesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceFilterSchema: Schema<ServiceFilter> = s.object<ServiceFilter>(
  {
    name: nameAwsCloudMapServicesApiSchema,
    values: s.array(s.string()),
    condition: s.optional(s.lazy(() => conditionAwsCloudMapServicesApiSchema)),
    _keysMap: {
      name: "Name",
      values: "Values",
      condition: "Condition",
    },
  },
  { additionalProperties: s.json() },
);
