<!-- Generated file — do not edit; regenerated with the SDK. -->

# Services — operations

Accessor: `client.services` · Source: `src/resources/services.ts` · 5 operations · Request and error types: namespace `Services`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-map`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createService

- **Signature**: `createService(request: Services.CreateServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, Services.CreateServiceError>`
- **Wire**: `POST /#CreateService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Services.CreateServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Services.CreateServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudMapServicesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudMapServicesApi` | `xAmzTargetAwsCloudMapServicesApiSchema` | `src/models/xamz-target-aws-cloud-map-services-api.ts` |

### deleteService

- **Signature**: `deleteService(request: Services.DeleteServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, Services.DeleteServiceError>`
- **Wire**: `POST /#DeleteService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Services.DeleteServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Services.DeleteServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteService` | `xAmzTargetDeleteServiceSchema` | `src/models/xamz-target-delete-service.ts` |

### getService

- **Signature**: `getService(request: Services.GetServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, Services.GetServiceError>`
- **Wire**: `POST /#GetService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Services.GetServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Services.GetServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetService` | `xAmzTargetGetServiceSchema` | `src/models/xamz-target-get-service.ts` |

### listServices

- **Signature**: `listServices(request: Services.ListServicesRequestParams, options?: RequestOptions): ApiPromise<undefined, Services.ListServicesError>`
- **Wire**: `POST /#ListServices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Services.ListServicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Services.ListServicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListServices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListServices` | `xAmzTargetListServicesSchema` | `src/models/xamz-target-list-services.ts` |

### updateService

- **Signature**: `updateService(request: Services.UpdateServiceRequestParams, options?: RequestOptions): ApiPromise<undefined, Services.UpdateServiceError>`
- **Wire**: `POST /#UpdateService`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Services.UpdateServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Services.UpdateServiceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateService` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateService` | `xAmzTargetUpdateServiceSchema` | `src/models/xamz-target-update-service.ts` |

