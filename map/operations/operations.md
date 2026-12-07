<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 15 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-map`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createHttpNamespace

- **Signature**: `createHttpNamespace(request: Operations.CreateHttpNamespaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreateHttpNamespaceError>`
- **Wire**: `POST /#CreateHttpNamespace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.CreateHttpNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateHttpNamespaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateHttpNamespace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateHttpNamespace` | `xAmzTargetCreateHttpNamespaceSchema` | `src/models/xamz-target-create-http-namespace.ts` |

### createPrivateDnsNamespace

- **Signature**: `createPrivateDnsNamespace(request: Operations.CreatePrivateDnsNamespaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreatePrivateDnsNamespaceError>`
- **Wire**: `POST /#CreatePrivateDnsNamespace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.CreatePrivateDnsNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePrivateDnsNamespaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePrivateDnsNamespace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePrivateDnsNamespace` | `xAmzTargetCreatePrivateDnsNamespaceSchema` | `src/models/xamz-target-create-private-dns-namespace.ts` |

### createPublicDnsNamespace

- **Signature**: `createPublicDnsNamespace(request: Operations.CreatePublicDnsNamespaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreatePublicDnsNamespaceError>`
- **Wire**: `POST /#CreatePublicDnsNamespace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.CreatePublicDnsNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePublicDnsNamespaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePublicDnsNamespace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePublicDnsNamespace` | `xAmzTargetCreatePublicDnsNamespaceSchema` | `src/models/xamz-target-create-public-dns-namespace.ts` |

### discoverInstances2

- **Signature**: `discoverInstances2(request: Operations.DiscoverInstances2Request, options?: RequestOptions): ApiPromise<undefined, Operations.DiscoverInstances2Error>`
- **Wire**: `POST /#DiscoverInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.DiscoverInstances2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DiscoverInstances2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDiscoverInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDiscoverInstances` | `xAmzTargetDiscoverInstancesSchema` | `src/models/xamz-target-discover-instances.ts` |

### discoverInstancesRevision

- **Signature**: `discoverInstancesRevision(request: Operations.DiscoverInstancesRevisionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DiscoverInstancesRevisionError>`
- **Wire**: `POST /#DiscoverInstancesRevision`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.DiscoverInstancesRevisionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DiscoverInstancesRevisionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDiscoverInstancesRevision` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDiscoverInstancesRevision` | `xAmzTargetDiscoverInstancesRevisionSchema` | `src/models/xamz-target-discover-instances-revision.ts` |

### getInstancesHealthStatus

- **Signature**: `getInstancesHealthStatus(request: Operations.GetInstancesHealthStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetInstancesHealthStatusError>`
- **Wire**: `POST /#GetInstancesHealthStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.GetInstancesHealthStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetInstancesHealthStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstancesHealthStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstancesHealthStatus` | `xAmzTargetGetInstancesHealthStatusSchema` | `src/models/xamz-target-get-instances-health-status.ts` |

### getOperation

- **Signature**: `getOperation(request: Operations.GetOperationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetOperationError>`
- **Wire**: `POST /#GetOperation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.GetOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetOperationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetOperation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetOperation` | `xAmzTargetGetOperationSchema` | `src/models/xamz-target-get-operation.ts` |

### listOperations

- **Signature**: `listOperations(request: Operations.ListOperationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListOperationsError>`
- **Wire**: `POST /#ListOperations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.ListOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListOperationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListOperations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListOperations` | `xAmzTargetListOperationsSchema` | `src/models/xamz-target-list-operations.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateHttpNamespace

- **Signature**: `updateHttpNamespace(request: Operations.UpdateHttpNamespaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateHttpNamespaceError>`
- **Wire**: `POST /#UpdateHttpNamespace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.UpdateHttpNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateHttpNamespaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateHttpNamespace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateHttpNamespace` | `xAmzTargetUpdateHttpNamespaceSchema` | `src/models/xamz-target-update-http-namespace.ts` |

### updateInstanceCustomHealthStatus

- **Signature**: `updateInstanceCustomHealthStatus(request: Operations.UpdateInstanceCustomHealthStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateInstanceCustomHealthStatusError>`
- **Wire**: `POST /#UpdateInstanceCustomHealthStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.UpdateInstanceCustomHealthStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateInstanceCustomHealthStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateInstanceCustomHealthStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateInstanceCustomHealthStatus` | `xAmzTargetUpdateInstanceCustomHealthStatusSchema` | `src/models/xamz-target-update-instance-custom-health-status.ts` |

### updatePrivateDnsNamespace

- **Signature**: `updatePrivateDnsNamespace(request: Operations.UpdatePrivateDnsNamespaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdatePrivateDnsNamespaceError>`
- **Wire**: `POST /#UpdatePrivateDnsNamespace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.UpdatePrivateDnsNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePrivateDnsNamespaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePrivateDnsNamespace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePrivateDnsNamespace` | `xAmzTargetUpdatePrivateDnsNamespaceSchema` | `src/models/xamz-target-update-private-dns-namespace.ts` |

### updatePublicDnsNamespace

- **Signature**: `updatePublicDnsNamespace(request: Operations.UpdatePublicDnsNamespaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdatePublicDnsNamespaceError>`
- **Wire**: `POST /#UpdatePublicDnsNamespace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Operations.UpdatePublicDnsNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePublicDnsNamespaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePublicDnsNamespace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePublicDnsNamespace` | `xAmzTargetUpdatePublicDnsNamespaceSchema` | `src/models/xamz-target-update-public-dns-namespace.ts` |

