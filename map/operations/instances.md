<!-- Generated file — do not edit; regenerated with the SDK. -->

# Instances — operations

Accessor: `client.instances` · Source: `src/resources/instances.ts` · 5 operations · Request and error types: namespace `Instances`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-map`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterInstance

- **Signature**: `deregisterInstance(request: Instances.DeregisterInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.DeregisterInstanceError>`
- **Wire**: `POST /#DeregisterInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Instances.DeregisterInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.DeregisterInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### discoverInstances

- **Signature**: `discoverInstances(request: Instances.DiscoverInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.DiscoverInstancesError>`
- **Wire**: `POST /#DiscoverInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Instances.DiscoverInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.DiscoverInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDiscoverInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDiscoverInstances` | `xAmzTargetDiscoverInstancesSchema` | `src/models/xamz-target-discover-instances.ts` |

### getInstance

- **Signature**: `getInstance(request: Instances.GetInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.GetInstanceError>`
- **Wire**: `POST /#GetInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Instances.GetInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.GetInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstance` | `xAmzTargetGetInstanceSchema` | `src/models/xamz-target-get-instance.ts` |

### listInstances

- **Signature**: `listInstances(request: Instances.ListInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.ListInstancesError>`
- **Wire**: `POST /#ListInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Instances.ListInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.ListInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInstances` | `xAmzTargetListInstancesSchema` | `src/models/xamz-target-list-instances.ts` |

### registerInstance

- **Signature**: `registerInstance(request: Instances.RegisterInstanceRequestParams, options?: RequestOptions): ApiPromise<undefined, Instances.RegisterInstanceError>`
- **Wire**: `POST /#RegisterInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Instances.RegisterInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Instances.RegisterInstanceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterInstance` | `xAmzTargetRegisterInstanceSchema` | `src/models/xamz-target-register-instance.ts` |

