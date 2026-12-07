export { AmazonCloudMapClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Instances } from "./resources/instances.js";
export { Namespaces } from "./resources/namespaces.js";
export { Operations } from "./resources/operations.js";
export { ServiceAttribute } from "./resources/service-attribute.js";
export { Services } from "./resources/services.js";

export { Condition, conditionSchema } from "./models/condition.js";
export {
  ConditionAwsCloudMapOperationsApi,
  conditionAwsCloudMapOperationsApiSchema,
} from "./models/condition-aws-cloud-map-operations-api.js";
export {
  ConditionAwsCloudMapServicesApi,
  conditionAwsCloudMapServicesApiSchema,
} from "./models/condition-aws-cloud-map-services-api.js";
export {
  createHttpNamespaceRequestSchema,
  type CreateHttpNamespaceRequest,
} from "./models/create-http-namespace-request.js";
export {
  createHttpNamespaceResponseSchema,
  type CreateHttpNamespaceResponse,
} from "./models/create-http-namespace-response.js";
export {
  createPrivateDnsNamespaceRequestSchema,
  type CreatePrivateDnsNamespaceRequest,
} from "./models/create-private-dns-namespace-request.js";
export {
  createPrivateDnsNamespaceResponseSchema,
  type CreatePrivateDnsNamespaceResponse,
} from "./models/create-private-dns-namespace-response.js";
export {
  createPublicDnsNamespaceRequestSchema,
  type CreatePublicDnsNamespaceRequest,
} from "./models/create-public-dns-namespace-request.js";
export {
  createPublicDnsNamespaceResponseSchema,
  type CreatePublicDnsNamespaceResponse,
} from "./models/create-public-dns-namespace-response.js";
export { createServiceRequestSchema, type CreateServiceRequest } from "./models/create-service-request.js";
export { createServiceResponseSchema, type CreateServiceResponse } from "./models/create-service-response.js";
export { customHealthNotFoundSchema, type CustomHealthNotFound } from "./models/custom-health-not-found.js";
export {
  customHealthNotFoundErrorSchema,
  type CustomHealthNotFoundError,
} from "./models/custom-health-not-found-error.js";
export {
  deleteNamespaceRequestSchema,
  type DeleteNamespaceRequest,
} from "./models/delete-namespace-request.js";
export {
  deleteNamespaceResponseSchema,
  type DeleteNamespaceResponse,
} from "./models/delete-namespace-response.js";
export {
  deleteServiceAttributesRequestSchema,
  type DeleteServiceAttributesRequest,
} from "./models/delete-service-attributes-request.js";
export { deleteServiceRequestSchema, type DeleteServiceRequest } from "./models/delete-service-request.js";
export {
  deregisterInstanceRequestSchema,
  type DeregisterInstanceRequest,
} from "./models/deregister-instance-request.js";
export {
  deregisterInstanceResponseSchema,
  type DeregisterInstanceResponse,
} from "./models/deregister-instance-response.js";
export {
  discoverInstancesRequestSchema,
  type DiscoverInstancesRequest,
} from "./models/discover-instances-request.js";
export {
  discoverInstancesResponseSchema,
  type DiscoverInstancesResponse,
} from "./models/discover-instances-response.js";
export {
  discoverInstancesRevisionRequestSchema,
  type DiscoverInstancesRevisionRequest,
} from "./models/discover-instances-revision-request.js";
export {
  discoverInstancesRevisionResponseSchema,
  type DiscoverInstancesRevisionResponse,
} from "./models/discover-instances-revision-response.js";
export { dnsConfigSchema, type DnsConfig } from "./models/dns-config.js";
export { dnsConfigChangeSchema, type DnsConfigChange } from "./models/dns-config-change.js";
export { dnsPropertiesSchema, type DnsProperties } from "./models/dns-properties.js";
export { dnsRecordSchema, type DnsRecord } from "./models/dns-record.js";
export { duplicateRequestSchema, type DuplicateRequest } from "./models/duplicate-request.js";
export { duplicateRequestErrorSchema, type DuplicateRequestError } from "./models/duplicate-request-error.js";
export { getInstanceRequestSchema, type GetInstanceRequest } from "./models/get-instance-request.js";
export { getInstanceResponseSchema, type GetInstanceResponse } from "./models/get-instance-response.js";
export {
  getInstancesHealthStatusRequestSchema,
  type GetInstancesHealthStatusRequest,
} from "./models/get-instances-health-status-request.js";
export {
  getInstancesHealthStatusResponseSchema,
  type GetInstancesHealthStatusResponse,
} from "./models/get-instances-health-status-response.js";
export { getNamespaceRequestSchema, type GetNamespaceRequest } from "./models/get-namespace-request.js";
export { getNamespaceResponseSchema, type GetNamespaceResponse } from "./models/get-namespace-response.js";
export { getOperationRequestSchema, type GetOperationRequest } from "./models/get-operation-request.js";
export { getOperationResponseSchema, type GetOperationResponse } from "./models/get-operation-response.js";
export {
  getServiceAttributesRequestSchema,
  type GetServiceAttributesRequest,
} from "./models/get-service-attributes-request.js";
export {
  getServiceAttributesResponseSchema,
  type GetServiceAttributesResponse,
} from "./models/get-service-attributes-response.js";
export { getServiceRequestSchema, type GetServiceRequest } from "./models/get-service-request.js";
export { getServiceResponseSchema, type GetServiceResponse } from "./models/get-service-response.js";
export { healthCheckConfigSchema, type HealthCheckConfig } from "./models/health-check-config.js";
export {
  healthCheckCustomConfigSchema,
  type HealthCheckCustomConfig,
} from "./models/health-check-custom-config.js";
export { HealthStatus, healthStatusSchema } from "./models/health-status.js";
export {
  HealthStatusHttpInstanceSummary,
  healthStatusHttpInstanceSummarySchema,
} from "./models/health-status-http-instance-summary.js";
export { httpInstanceSummarySchema, type HttpInstanceSummary } from "./models/http-instance-summary.js";
export { httpNamespaceChangeSchema, type HttpNamespaceChange } from "./models/http-namespace-change.js";
export { httpPropertiesSchema, type HttpProperties } from "./models/http-properties.js";
export { instanceSchema, type Instance } from "./models/instance.js";
export { instanceNotFoundSchema, type InstanceNotFound } from "./models/instance-not-found.js";
export {
  instanceNotFoundErrorSchema,
  type InstanceNotFoundError,
} from "./models/instance-not-found-error.js";
export { instanceSummarySchema, type InstanceSummary } from "./models/instance-summary.js";
export { invalidInputSchema, type InvalidInput } from "./models/invalid-input.js";
export { invalidInputErrorSchema, type InvalidInputError } from "./models/invalid-input-error.js";
export { listInstancesRequestSchema, type ListInstancesRequest } from "./models/list-instances-request.js";
export { listInstancesResponseSchema, type ListInstancesResponse } from "./models/list-instances-response.js";
export { listNamespacesRequestSchema, type ListNamespacesRequest } from "./models/list-namespaces-request.js";
export {
  listNamespacesResponseSchema,
  type ListNamespacesResponse,
} from "./models/list-namespaces-response.js";
export { listOperationsRequestSchema, type ListOperationsRequest } from "./models/list-operations-request.js";
export {
  listOperationsResponseSchema,
  type ListOperationsResponse,
} from "./models/list-operations-response.js";
export { listServicesRequestSchema, type ListServicesRequest } from "./models/list-services-request.js";
export { listServicesResponseSchema, type ListServicesResponse } from "./models/list-services-response.js";
export {
  listTagsForResourceRequestSchema,
  type ListTagsForResourceRequest,
} from "./models/list-tags-for-resource-request.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { Name, nameSchema } from "./models/name.js";
export {
  NameAwsCloudMapOperationsApi,
  nameAwsCloudMapOperationsApiSchema,
} from "./models/name-aws-cloud-map-operations-api.js";
export {
  NameAwsCloudMapServicesApi,
  nameAwsCloudMapServicesApiSchema,
} from "./models/name-aws-cloud-map-services-api.js";
export { namespaceSchema, type Namespace } from "./models/namespace.js";
export { namespaceFilterSchema, type NamespaceFilter } from "./models/namespace-filter.js";
export { namespaceNotFoundSchema, type NamespaceNotFound } from "./models/namespace-not-found.js";
export {
  namespaceNotFoundErrorSchema,
  type NamespaceNotFoundError,
} from "./models/namespace-not-found-error.js";
export { namespacePropertiesSchema, type NamespaceProperties } from "./models/namespace-properties.js";
export { namespaceSummarySchema, type NamespaceSummary } from "./models/namespace-summary.js";
export { operationSchema, type Operation } from "./models/operation.js";
export { operationFilterSchema, type OperationFilter } from "./models/operation-filter.js";
export { operationNotFoundSchema, type OperationNotFound } from "./models/operation-not-found.js";
export {
  operationNotFoundErrorSchema,
  type OperationNotFoundError,
} from "./models/operation-not-found-error.js";
export { operationSummarySchema, type OperationSummary } from "./models/operation-summary.js";
export {
  privateDnsNamespaceChangeSchema,
  type PrivateDnsNamespaceChange,
} from "./models/private-dns-namespace-change.js";
export {
  privateDnsNamespacePropertiesSchema,
  type PrivateDnsNamespaceProperties,
} from "./models/private-dns-namespace-properties.js";
export {
  privateDnsNamespacePropertiesChangeSchema,
  type PrivateDnsNamespacePropertiesChange,
} from "./models/private-dns-namespace-properties-change.js";
export {
  privateDnsPropertiesMutableSchema,
  type PrivateDnsPropertiesMutable,
} from "./models/private-dns-properties-mutable.js";
export {
  privateDnsPropertiesMutableChangeSchema,
  type PrivateDnsPropertiesMutableChange,
} from "./models/private-dns-properties-mutable-change.js";
export {
  publicDnsNamespaceChangeSchema,
  type PublicDnsNamespaceChange,
} from "./models/public-dns-namespace-change.js";
export {
  publicDnsNamespacePropertiesSchema,
  type PublicDnsNamespaceProperties,
} from "./models/public-dns-namespace-properties.js";
export {
  publicDnsNamespacePropertiesChangeSchema,
  type PublicDnsNamespacePropertiesChange,
} from "./models/public-dns-namespace-properties-change.js";
export {
  publicDnsPropertiesMutableSchema,
  type PublicDnsPropertiesMutable,
} from "./models/public-dns-properties-mutable.js";
export {
  publicDnsPropertiesMutableChangeSchema,
  type PublicDnsPropertiesMutableChange,
} from "./models/public-dns-properties-mutable-change.js";
export {
  registerInstanceRequestSchema,
  type RegisterInstanceRequest,
} from "./models/register-instance-request.js";
export {
  registerInstanceResponseSchema,
  type RegisterInstanceResponse,
} from "./models/register-instance-response.js";
export { requestLimitExceededSchema, type RequestLimitExceeded } from "./models/request-limit-exceeded.js";
export {
  requestLimitExceededErrorSchema,
  type RequestLimitExceededError,
} from "./models/request-limit-exceeded-error.js";
export { resourceInUseSchema, type ResourceInUse } from "./models/resource-in-use.js";
export { resourceInUseErrorSchema, type ResourceInUseError } from "./models/resource-in-use-error.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { RoutingPolicy, routingPolicySchema } from "./models/routing-policy.js";
export { soaSchema, type Soa } from "./models/soa.js";
export { soaChangeSchema, type SoaChange } from "./models/soa-change.js";
export { serviceSchema, type Service } from "./models/service.js";
export { serviceAttributesSchema, type ServiceAttributes } from "./models/service-attributes.js";
export { serviceChangeSchema, type ServiceChange } from "./models/service-change.js";
export { serviceFilterSchema, type ServiceFilter } from "./models/service-filter.js";
export { serviceNotFoundSchema, type ServiceNotFound } from "./models/service-not-found.js";
export { serviceNotFoundErrorSchema, type ServiceNotFoundError } from "./models/service-not-found-error.js";
export { serviceSummarySchema, type ServiceSummary } from "./models/service-summary.js";
export { Status, statusSchema } from "./models/status.js";
export { StatusOperation, statusOperationSchema } from "./models/status-operation.js";
export { StatusOperationSummary, statusOperationSummarySchema } from "./models/status-operation-summary.js";
export {
  StatusUpdateInstanceCustomHealthStatusRequest,
  statusUpdateInstanceCustomHealthStatusRequestSchema,
} from "./models/status-update-instance-custom-health-status-request.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { Type, typeSchema } from "./models/type.js";
export {
  TypeAwsCloudMapOperationsApi,
  typeAwsCloudMapOperationsApiSchema,
} from "./models/type-aws-cloud-map-operations-api.js";
export {
  TypeAwsCloudMapServicesApi,
  typeAwsCloudMapServicesApiSchema,
} from "./models/type-aws-cloud-map-services-api.js";
export {
  TypeCreateServiceRequest,
  typeCreateServiceRequestSchema,
} from "./models/type-create-service-request.js";
export { TypeHttp, typeHttpSchema } from "./models/type-http.js";
export { TypeHealthCheckConfig, typeHealthCheckConfigSchema } from "./models/type-health-check-config.js";
export { TypeNamespaceSummary, typeNamespaceSummarySchema } from "./models/type-namespace-summary.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export {
  updateHttpNamespaceRequestSchema,
  type UpdateHttpNamespaceRequest,
} from "./models/update-http-namespace-request.js";
export {
  updateHttpNamespaceResponseSchema,
  type UpdateHttpNamespaceResponse,
} from "./models/update-http-namespace-response.js";
export {
  updateInstanceCustomHealthStatusRequestSchema,
  type UpdateInstanceCustomHealthStatusRequest,
} from "./models/update-instance-custom-health-status-request.js";
export {
  updatePrivateDnsNamespaceRequestSchema,
  type UpdatePrivateDnsNamespaceRequest,
} from "./models/update-private-dns-namespace-request.js";
export {
  updatePrivateDnsNamespaceResponseSchema,
  type UpdatePrivateDnsNamespaceResponse,
} from "./models/update-private-dns-namespace-response.js";
export {
  updatePublicDnsNamespaceRequestSchema,
  type UpdatePublicDnsNamespaceRequest,
} from "./models/update-public-dns-namespace-request.js";
export {
  updatePublicDnsNamespaceResponseSchema,
  type UpdatePublicDnsNamespaceResponse,
} from "./models/update-public-dns-namespace-response.js";
export {
  updateServiceAttributesRequestSchema,
  type UpdateServiceAttributesRequest,
} from "./models/update-service-attributes-request.js";
export { updateServiceRequestSchema, type UpdateServiceRequest } from "./models/update-service-request.js";
export { updateServiceResponseSchema, type UpdateServiceResponse } from "./models/update-service-response.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsCloudMapNamespacesApi,
  xAmzTargetAwsCloudMapNamespacesApiSchema,
} from "./models/xamz-target-aws-cloud-map-namespaces-api.js";
export {
  XAmzTargetAwsCloudMapServiceAttributeApi,
  xAmzTargetAwsCloudMapServiceAttributeApiSchema,
} from "./models/xamz-target-aws-cloud-map-service-attribute-api.js";
export {
  XAmzTargetAwsCloudMapServicesApi,
  xAmzTargetAwsCloudMapServicesApiSchema,
} from "./models/xamz-target-aws-cloud-map-services-api.js";
export {
  XAmzTargetCreateHttpNamespace,
  xAmzTargetCreateHttpNamespaceSchema,
} from "./models/xamz-target-create-http-namespace.js";
export {
  XAmzTargetCreatePrivateDnsNamespace,
  xAmzTargetCreatePrivateDnsNamespaceSchema,
} from "./models/xamz-target-create-private-dns-namespace.js";
export {
  XAmzTargetCreatePublicDnsNamespace,
  xAmzTargetCreatePublicDnsNamespaceSchema,
} from "./models/xamz-target-create-public-dns-namespace.js";
export {
  XAmzTargetDeleteService,
  xAmzTargetDeleteServiceSchema,
} from "./models/xamz-target-delete-service.js";
export {
  XAmzTargetDiscoverInstances,
  xAmzTargetDiscoverInstancesSchema,
} from "./models/xamz-target-discover-instances.js";
export {
  XAmzTargetDiscoverInstancesRevision,
  xAmzTargetDiscoverInstancesRevisionSchema,
} from "./models/xamz-target-discover-instances-revision.js";
export { XAmzTargetGetInstance, xAmzTargetGetInstanceSchema } from "./models/xamz-target-get-instance.js";
export {
  XAmzTargetGetInstancesHealthStatus,
  xAmzTargetGetInstancesHealthStatusSchema,
} from "./models/xamz-target-get-instances-health-status.js";
export { XAmzTargetGetNamespace, xAmzTargetGetNamespaceSchema } from "./models/xamz-target-get-namespace.js";
export { XAmzTargetGetOperation, xAmzTargetGetOperationSchema } from "./models/xamz-target-get-operation.js";
export { XAmzTargetGetService, xAmzTargetGetServiceSchema } from "./models/xamz-target-get-service.js";
export {
  XAmzTargetGetServiceAttributes,
  xAmzTargetGetServiceAttributesSchema,
} from "./models/xamz-target-get-service-attributes.js";
export {
  XAmzTargetListInstances,
  xAmzTargetListInstancesSchema,
} from "./models/xamz-target-list-instances.js";
export {
  XAmzTargetListNamespaces,
  xAmzTargetListNamespacesSchema,
} from "./models/xamz-target-list-namespaces.js";
export {
  XAmzTargetListOperations,
  xAmzTargetListOperationsSchema,
} from "./models/xamz-target-list-operations.js";
export { XAmzTargetListServices, xAmzTargetListServicesSchema } from "./models/xamz-target-list-services.js";
export {
  XAmzTargetListTagsForResource,
  xAmzTargetListTagsForResourceSchema,
} from "./models/xamz-target-list-tags-for-resource.js";
export {
  XAmzTargetRegisterInstance,
  xAmzTargetRegisterInstanceSchema,
} from "./models/xamz-target-register-instance.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateHttpNamespace,
  xAmzTargetUpdateHttpNamespaceSchema,
} from "./models/xamz-target-update-http-namespace.js";
export {
  XAmzTargetUpdateInstanceCustomHealthStatus,
  xAmzTargetUpdateInstanceCustomHealthStatusSchema,
} from "./models/xamz-target-update-instance-custom-health-status.js";
export {
  XAmzTargetUpdatePrivateDnsNamespace,
  xAmzTargetUpdatePrivateDnsNamespaceSchema,
} from "./models/xamz-target-update-private-dns-namespace.js";
export {
  XAmzTargetUpdatePublicDnsNamespace,
  xAmzTargetUpdatePublicDnsNamespaceSchema,
} from "./models/xamz-target-update-public-dns-namespace.js";
export {
  XAmzTargetUpdateService,
  xAmzTargetUpdateServiceSchema,
} from "./models/xamz-target-update-service.js";
export {
  XAmzTargetUpdateServiceAttributes,
  xAmzTargetUpdateServiceAttributesSchema,
} from "./models/xamz-target-update-service-attributes.js";

export {
  CoreError as AmazonCloudMapError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
