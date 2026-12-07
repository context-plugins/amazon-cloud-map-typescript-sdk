<!-- Generated file — do not edit; regenerated with the SDK. -->

# Namespaces — operations

Accessor: `client.namespaces` · Source: `src/resources/namespaces.ts` · 3 operations · Request and error types: namespace `Namespaces`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-map`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteNamespace

- **Signature**: `deleteNamespace(request: Namespaces.DeleteNamespaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Namespaces.DeleteNamespaceError>`
- **Wire**: `POST /#DeleteNamespace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Namespaces.DeleteNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Namespaces.DeleteNamespaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudMapNamespacesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudMapNamespacesApi` | `xAmzTargetAwsCloudMapNamespacesApiSchema` | `src/models/xamz-target-aws-cloud-map-namespaces-api.ts` |

### getNamespace

- **Signature**: `getNamespace(request: Namespaces.GetNamespaceRequestParams, options?: RequestOptions): ApiPromise<undefined, Namespaces.GetNamespaceError>`
- **Wire**: `POST /#GetNamespace`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Namespaces.GetNamespaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Namespaces.GetNamespaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetNamespace` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetNamespace` | `xAmzTargetGetNamespaceSchema` | `src/models/xamz-target-get-namespace.ts` |

### listNamespaces

- **Signature**: `listNamespaces(request: Namespaces.ListNamespacesRequestParams, options?: RequestOptions): ApiPromise<undefined, Namespaces.ListNamespacesError>`
- **Wire**: `POST /#ListNamespaces`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudMapError` with `kind: "api"`, an instance of `Namespaces.ListNamespacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Namespaces.ListNamespacesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListNamespaces` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListNamespaces` | `xAmzTargetListNamespacesSchema` | `src/models/xamz-target-list-namespaces.ts` |

