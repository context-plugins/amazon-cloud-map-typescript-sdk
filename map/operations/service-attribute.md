<!-- Generated file — do not edit; regenerated with the SDK. -->

# ServiceAttribute — operations

Accessor: `client.serviceAttribute` · Source: `src/resources/service-attribute.ts` · 3 operations · Request and error types: namespace `ServiceAttribute`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-map`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteServiceAttributes

- **Signature**: `deleteServiceAttributes(request: ServiceAttribute.DeleteServiceAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceAttribute.DeleteServiceAttributesError>`
- **Wire**: `POST /#DeleteServiceAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `ServiceAttribute.DeleteServiceAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceAttribute.DeleteServiceAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudMapServiceAttributeApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudMapServiceAttributeApi` | `xAmzTargetAwsCloudMapServiceAttributeApiSchema` | `src/models/xamz-target-aws-cloud-map-service-attribute-api.ts` |

### getServiceAttributes

- **Signature**: `getServiceAttributes(request: ServiceAttribute.GetServiceAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceAttribute.GetServiceAttributesError>`
- **Wire**: `POST /#GetServiceAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `ServiceAttribute.GetServiceAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceAttribute.GetServiceAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetServiceAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetServiceAttributes` | `xAmzTargetGetServiceAttributesSchema` | `src/models/xamz-target-get-service-attributes.ts` |

### updateServiceAttributes

- **Signature**: `updateServiceAttributes(request: ServiceAttribute.UpdateServiceAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceAttribute.UpdateServiceAttributesError>`
- **Wire**: `POST /#UpdateServiceAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `ServiceAttribute.UpdateServiceAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceAttribute.UpdateServiceAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateServiceAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateServiceAttributes` | `xAmzTargetUpdateServiceAttributesSchema` | `src/models/xamz-target-update-service-attributes.ts` |

