# Reference

> Source: [AmazonCloudMapClient](src/client.ts)

## Instances

> Source: [Instances](src/resources/instances.ts)

<details>
<summary><code>deregisterInstance(request: Instances.DeregisterInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.DeregisterInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for the specified instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.deregisterInstance({
    xAmzTarget: XAmzTarget.Route53AutoNamingV20170314DeregisterInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.DeregisterInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .deregisterInstance({ xAmzTarget: XAmzTarget.Route53AutoNamingV20170314DeregisterInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.deregisterInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.DeregisterInstanceError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.deregisterInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.DeregisterInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>discoverInstances(request: Instances.DiscoverInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.DiscoverInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovers registered instances for a specified namespace and service. You can use DiscoverInstances to discover instances for any type of namespace. DiscoverInstances returns a randomized list of instances allowing customers to distribute traffic evenly across instances. For public and private DNS namespaces, you can also use DNS queries to discover instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.discoverInstances({
    xAmzTarget: XAmzTargetDiscoverInstances.Route53AutoNamingV20170314DiscoverInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.DiscoverInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .discoverInstances({ xAmzTarget: XAmzTargetDiscoverInstances.Route53AutoNamingV20170314DiscoverInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDiscoverInstances](src/models/xamz-target-discover-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.discoverInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.DiscoverInstancesError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.discoverInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.DiscoverInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstance(request: Instances.GetInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.GetInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a specified instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.getInstance({
    xAmzTarget: XAmzTargetGetInstance.Route53AutoNamingV20170314GetInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.GetInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .getInstance({ xAmzTarget: XAmzTargetGetInstance.Route53AutoNamingV20170314GetInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstance](src/models/xamz-target-get-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.getInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.GetInstanceError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.getInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.GetInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstances(request: Instances.ListInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.ListInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists summary information about the instances that you registered by using a specified service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.listInstances({
    xAmzTarget: XAmzTargetListInstances.Route53AutoNamingV20170314ListInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.ListInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .listInstances({ xAmzTarget: XAmzTargetListInstances.Route53AutoNamingV20170314ListInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInstances](src/models/xamz-target-list-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.listInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.ListInstancesError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.listInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.ListInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerInstance(request: Instances.RegisterInstanceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Instances.RegisterInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates one or more records and, optionally, creates a health check based on the settings in a specified service. When you submit a RegisterInstance request, the following occurs: For each DNS record that you define in the service that's specified by ServiceId, a record is created or updated in the hosted zone that's associated with the corresponding namespace. If the service includes HealthCheckConfig, a health check is created based on the settings in the health check configuration. The health check, if any, is associated with each of the new or updated records. One RegisterInstance request must complete before you can submit another request and specify the same service ID and instance ID. For more information, see CreateService. When Cloud Map receives a DNS query for the specified DNS name, it returns the applicable value: If the health check is healthy: returns all the records If the health check is unhealthy: returns the applicable value for the last healthy instance If you didn't specify a health check configuration: returns all the records For the current quota on the number of instances that you can register using the same namespace and using the same service, s

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instances.registerInstance({
    xAmzTarget: XAmzTargetRegisterInstance.Route53AutoNamingV20170314RegisterInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Instances.RegisterInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instances
  .registerInstance({ xAmzTarget: XAmzTargetRegisterInstance.Route53AutoNamingV20170314RegisterInstance })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterInstance](src/models/xamz-target-register-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instances.registerInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Instances.RegisterInstanceError](src/resources/instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instances.registerInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Instances.RegisterInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Namespaces

> Source: [Namespaces](src/resources/namespaces.ts)

<details>
<summary><code>deleteNamespace(request: Namespaces.DeleteNamespaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Namespaces.DeleteNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a namespace from the current account. If the namespace still contains one or more services, the request fails.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.namespaces.deleteNamespace({
    xAmzTarget: XAmzTargetAwsCloudMapNamespacesApi.Route53AutoNamingV20170314DeleteNamespace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Namespaces.DeleteNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.namespaces
  .deleteNamespace({
    xAmzTarget: XAmzTargetAwsCloudMapNamespacesApi.Route53AutoNamingV20170314DeleteNamespace,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudMapNamespacesApi](src/models/xamz-target-aws-cloud-map-namespaces-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.namespaces.deleteNamespace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Namespaces.DeleteNamespaceError](src/resources/namespaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.namespaces.deleteNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Namespaces.DeleteNamespaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNamespace(request: Namespaces.GetNamespaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Namespaces.GetNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a namespace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.namespaces.getNamespace({
    xAmzTarget: XAmzTargetGetNamespace.Route53AutoNamingV20170314GetNamespace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Namespaces.GetNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.namespaces
  .getNamespace({ xAmzTarget: XAmzTargetGetNamespace.Route53AutoNamingV20170314GetNamespace })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetNamespace](src/models/xamz-target-get-namespace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.namespaces.getNamespace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Namespaces.GetNamespaceError](src/resources/namespaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.namespaces.getNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Namespaces.GetNamespaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNamespaces(request: Namespaces.ListNamespacesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Namespaces.ListNamespacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists summary information about the namespaces that were created by the current Amazon Web Services account and shared with the current Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.namespaces.listNamespaces({
    xAmzTarget: XAmzTargetListNamespaces.Route53AutoNamingV20170314ListNamespaces,
  });
} catch (err) {
  // TODO: Handle 'err' of type Namespaces.ListNamespacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.namespaces
  .listNamespaces({ xAmzTarget: XAmzTargetListNamespaces.Route53AutoNamingV20170314ListNamespaces })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListNamespaces](src/models/xamz-target-list-namespaces.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.namespaces.listNamespaces(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Namespaces.ListNamespacesError](src/resources/namespaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.namespaces.listNamespaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Namespaces.ListNamespacesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createHttpNamespace(request: Operations.CreateHttpNamespaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateHttpNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an HTTP namespace. Service instances registered using an HTTP namespace can be discovered using a DiscoverInstances request but can't be discovered using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see Cloud Map quotas in the Cloud Map Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createHttpNamespace({
    xAmzTarget: XAmzTargetCreateHttpNamespace.Route53AutoNamingV20170314CreateHttpNamespace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateHttpNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createHttpNamespace({
    xAmzTarget: XAmzTargetCreateHttpNamespace.Route53AutoNamingV20170314CreateHttpNamespace,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateHttpNamespace](src/models/xamz-target-create-http-namespace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createHttpNamespace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateHttpNamespaceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createHttpNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateHttpNamespaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPrivateDnsNamespace(request: Operations.CreatePrivateDnsNamespaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreatePrivateDnsNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a private namespace based on DNS, which is visible only inside a specified Amazon VPC. The namespace defines your service naming scheme. For example, if you name your namespace example.com and name your service backend, the resulting DNS name for the service is backend.example.com. Service instances that are registered using a private DNS namespace can be discovered using either a DiscoverInstances request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see Cloud Map quotas in the Cloud Map Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createPrivateDnsNamespace({
    xAmzTarget: XAmzTargetCreatePrivateDnsNamespace.Route53AutoNamingV20170314CreatePrivateDnsNamespace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePrivateDnsNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createPrivateDnsNamespace({
    xAmzTarget: XAmzTargetCreatePrivateDnsNamespace.Route53AutoNamingV20170314CreatePrivateDnsNamespace,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePrivateDnsNamespace](src/models/xamz-target-create-private-dns-namespace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPrivateDnsNamespace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreatePrivateDnsNamespaceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPrivateDnsNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreatePrivateDnsNamespaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPublicDnsNamespace(request: Operations.CreatePublicDnsNamespaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreatePublicDnsNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a public namespace based on DNS, which is visible on the internet. The namespace defines your service naming scheme. For example, if you name your namespace example.com and name your service backend, the resulting DNS name for the service is backend.example.com. You can discover instances that were registered with a public DNS namespace by using either a DiscoverInstances request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see Cloud Map quotas in the Cloud Map Developer Guide. The CreatePublicDnsNamespace API operation is not supported in the Amazon Web Services GovCloud (US) Regions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createPublicDnsNamespace({
    xAmzTarget: XAmzTargetCreatePublicDnsNamespace.Route53AutoNamingV20170314CreatePublicDnsNamespace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePublicDnsNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createPublicDnsNamespace({
    xAmzTarget: XAmzTargetCreatePublicDnsNamespace.Route53AutoNamingV20170314CreatePublicDnsNamespace,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePublicDnsNamespace](src/models/xamz-target-create-public-dns-namespace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPublicDnsNamespace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreatePublicDnsNamespaceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPublicDnsNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreatePublicDnsNamespaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>discoverInstances2(request: Operations.DiscoverInstances2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DiscoverInstances2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovers registered instances for a specified namespace and service. You can use DiscoverInstances to discover instances for any type of namespace. DiscoverInstances returns a randomized list of instances allowing customers to distribute traffic evenly across instances. For public and private DNS namespaces, you can also use DNS queries to discover instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.discoverInstances2({
    xAmzTarget: XAmzTargetDiscoverInstances.Route53AutoNamingV20170314DiscoverInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DiscoverInstances2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .discoverInstances2({ xAmzTarget: XAmzTargetDiscoverInstances.Route53AutoNamingV20170314DiscoverInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDiscoverInstances](src/models/xamz-target-discover-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.discoverInstances2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DiscoverInstances2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.discoverInstances2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DiscoverInstances2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>discoverInstancesRevision(request: Operations.DiscoverInstancesRevisionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DiscoverInstancesRevisionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovers the increasing revision associated with an instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.discoverInstancesRevision({
    xAmzTarget: XAmzTargetDiscoverInstancesRevision.Route53AutoNamingV20170314DiscoverInstancesRevision,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DiscoverInstancesRevisionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .discoverInstancesRevision({
    xAmzTarget: XAmzTargetDiscoverInstancesRevision.Route53AutoNamingV20170314DiscoverInstancesRevision,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDiscoverInstancesRevision](src/models/xamz-target-discover-instances-revision.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.discoverInstancesRevision(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DiscoverInstancesRevisionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.discoverInstancesRevision(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DiscoverInstancesRevisionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstancesHealthStatus(request: Operations.GetInstancesHealthStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetInstancesHealthStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the current health status (Healthy, Unhealthy, or Unknown) of one or more instances that are associated with a specified service. There's a brief delay between when you register an instance and when the health status for the instance is available.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getInstancesHealthStatus({
    xAmzTarget: XAmzTargetGetInstancesHealthStatus.Route53AutoNamingV20170314GetInstancesHealthStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetInstancesHealthStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getInstancesHealthStatus({
    xAmzTarget: XAmzTargetGetInstancesHealthStatus.Route53AutoNamingV20170314GetInstancesHealthStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInstancesHealthStatus](src/models/xamz-target-get-instances-health-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getInstancesHealthStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetInstancesHealthStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getInstancesHealthStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetInstancesHealthStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOperation(request: Operations.GetOperationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about any operation that returns an operation ID in the response, such as a CreateHttpNamespace request. To get a list of operations that match specified criteria, see ListOperations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getOperation({
    xAmzTarget: XAmzTargetGetOperation.Route53AutoNamingV20170314GetOperation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getOperation({ xAmzTarget: XAmzTargetGetOperation.Route53AutoNamingV20170314GetOperation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOperation](src/models/xamz-target-get-operation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOperation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetOperationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetOperationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOperations(request: Operations.ListOperationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListOperationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists operations that match the criteria that you specify.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listOperations({
    xAmzTarget: XAmzTargetListOperations.Route53AutoNamingV20170314ListOperations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListOperationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listOperations({ xAmzTarget: XAmzTargetListOperations.Route53AutoNamingV20170314ListOperations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListOperations](src/models/xamz-target-list-operations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listOperations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListOperationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listOperations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListOperationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists tags for the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.Route53AutoNamingV20170314ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.Route53AutoNamingV20170314ListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({
    xAmzTarget: XAmzTargetTagResource.Route53AutoNamingV20170314TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.Route53AutoNamingV20170314TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.Route53AutoNamingV20170314UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.Route53AutoNamingV20170314UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateHttpNamespace(request: Operations.UpdateHttpNamespaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateHttpNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an HTTP namespace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateHttpNamespace({
    xAmzTarget: XAmzTargetUpdateHttpNamespace.Route53AutoNamingV20170314UpdateHttpNamespace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateHttpNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateHttpNamespace({
    xAmzTarget: XAmzTargetUpdateHttpNamespace.Route53AutoNamingV20170314UpdateHttpNamespace,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateHttpNamespace](src/models/xamz-target-update-http-namespace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateHttpNamespace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateHttpNamespaceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateHttpNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateHttpNamespaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInstanceCustomHealthStatus(request: Operations.UpdateInstanceCustomHealthStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateInstanceCustomHealthStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to change the health status of a custom health check to healthy or unhealthy. You can use UpdateInstanceCustomHealthStatus to change the status only for custom health checks, which you define using HealthCheckCustomConfig when you create a service. You can't use it to change the status for Route 53 health checks, which you define using HealthCheckConfig. For more information, see HealthCheckCustomConfig.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateInstanceCustomHealthStatus({
    xAmzTarget:
      XAmzTargetUpdateInstanceCustomHealthStatus.Route53AutoNamingV20170314UpdateInstanceCustomHealthStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateInstanceCustomHealthStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateInstanceCustomHealthStatus({
    xAmzTarget:
      XAmzTargetUpdateInstanceCustomHealthStatus.Route53AutoNamingV20170314UpdateInstanceCustomHealthStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateInstanceCustomHealthStatus](src/models/xamz-target-update-instance-custom-health-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateInstanceCustomHealthStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateInstanceCustomHealthStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateInstanceCustomHealthStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateInstanceCustomHealthStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePrivateDnsNamespace(request: Operations.UpdatePrivateDnsNamespaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdatePrivateDnsNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a private DNS namespace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updatePrivateDnsNamespace({
    xAmzTarget: XAmzTargetUpdatePrivateDnsNamespace.Route53AutoNamingV20170314UpdatePrivateDnsNamespace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePrivateDnsNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updatePrivateDnsNamespace({
    xAmzTarget: XAmzTargetUpdatePrivateDnsNamespace.Route53AutoNamingV20170314UpdatePrivateDnsNamespace,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePrivateDnsNamespace](src/models/xamz-target-update-private-dns-namespace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePrivateDnsNamespace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdatePrivateDnsNamespaceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePrivateDnsNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdatePrivateDnsNamespaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePublicDnsNamespace(request: Operations.UpdatePublicDnsNamespaceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdatePublicDnsNamespaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a public DNS namespace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updatePublicDnsNamespace({
    xAmzTarget: XAmzTargetUpdatePublicDnsNamespace.Route53AutoNamingV20170314UpdatePublicDnsNamespace,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePublicDnsNamespaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updatePublicDnsNamespace({
    xAmzTarget: XAmzTargetUpdatePublicDnsNamespace.Route53AutoNamingV20170314UpdatePublicDnsNamespace,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePublicDnsNamespace](src/models/xamz-target-update-public-dns-namespace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePublicDnsNamespace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdatePublicDnsNamespaceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePublicDnsNamespace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdatePublicDnsNamespaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ServiceAttribute

> Source: [ServiceAttribute](src/resources/service-attribute.ts)

<details>
<summary><code>deleteServiceAttributes(request: ServiceAttribute.DeleteServiceAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceAttribute.DeleteServiceAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specific attributes associated with a service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceAttribute.deleteServiceAttributes({
    xAmzTarget: XAmzTargetAwsCloudMapServiceAttributeApi.Route53AutoNamingV20170314DeleteServiceAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceAttribute.DeleteServiceAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceAttribute
  .deleteServiceAttributes({
    xAmzTarget: XAmzTargetAwsCloudMapServiceAttributeApi.Route53AutoNamingV20170314DeleteServiceAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudMapServiceAttributeApi](src/models/xamz-target-aws-cloud-map-service-attribute-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceAttribute.deleteServiceAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceAttribute.DeleteServiceAttributesError](src/resources/service-attribute.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceAttribute.deleteServiceAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceAttribute.DeleteServiceAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServiceAttributes(request: ServiceAttribute.GetServiceAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceAttribute.GetServiceAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the attributes associated with a specified service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceAttribute.getServiceAttributes({
    xAmzTarget: XAmzTargetGetServiceAttributes.Route53AutoNamingV20170314GetServiceAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceAttribute.GetServiceAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceAttribute
  .getServiceAttributes({
    xAmzTarget: XAmzTargetGetServiceAttributes.Route53AutoNamingV20170314GetServiceAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetServiceAttributes](src/models/xamz-target-get-service-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceAttribute.getServiceAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceAttribute.GetServiceAttributesError](src/resources/service-attribute.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceAttribute.getServiceAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceAttribute.GetServiceAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateServiceAttributes(request: ServiceAttribute.UpdateServiceAttributesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceAttribute.UpdateServiceAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to update a specified service to add service-level attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceAttribute.updateServiceAttributes({
    xAmzTarget: XAmzTargetUpdateServiceAttributes.Route53AutoNamingV20170314UpdateServiceAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceAttribute.UpdateServiceAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceAttribute
  .updateServiceAttributes({
    xAmzTarget: XAmzTargetUpdateServiceAttributes.Route53AutoNamingV20170314UpdateServiceAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateServiceAttributes](src/models/xamz-target-update-service-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceAttribute.updateServiceAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceAttribute.UpdateServiceAttributesError](src/resources/service-attribute.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceAttribute.updateServiceAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceAttribute.UpdateServiceAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Services

> Source: [Services](src/resources/services.ts)

<details>
<summary><code>createService(request: Services.CreateServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Services.CreateServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a service. This action defines the configuration for the following entities: For public and private DNS namespaces, one of the following combinations of DNS records in Amazon Route 53: A AAAA A and AAAA SRV CNAME Optionally, a health check After you create the service, you can submit a RegisterInstance request, and Cloud Map uses the values in the configuration to create the specified entities. For the current quota on the number of instances that you can register using the same namespace and using the same service, see Cloud Map quotas in the Cloud Map Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.services.createService({
    xAmzTarget: XAmzTargetAwsCloudMapServicesApi.Route53AutoNamingV20170314CreateService,
  });
} catch (err) {
  // TODO: Handle 'err' of type Services.CreateServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.services
  .createService({ xAmzTarget: XAmzTargetAwsCloudMapServicesApi.Route53AutoNamingV20170314CreateService })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudMapServicesApi](src/models/xamz-target-aws-cloud-map-services-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.services.createService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Services.CreateServiceError](src/resources/services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.services.createService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Services.CreateServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteService(request: Services.DeleteServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Services.DeleteServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified service and all associated service attributes. If the service still contains one or more registered instances, the request fails.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.services.deleteService({
    xAmzTarget: XAmzTargetDeleteService.Route53AutoNamingV20170314DeleteService,
  });
} catch (err) {
  // TODO: Handle 'err' of type Services.DeleteServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.services
  .deleteService({ xAmzTarget: XAmzTargetDeleteService.Route53AutoNamingV20170314DeleteService })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteService](src/models/xamz-target-delete-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.services.deleteService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Services.DeleteServiceError](src/resources/services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.services.deleteService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Services.DeleteServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getService(request: Services.GetServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Services.GetServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the settings for a specified service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.services.getService({ xAmzTarget: XAmzTargetGetService.Route53AutoNamingV20170314GetService });
} catch (err) {
  // TODO: Handle 'err' of type Services.GetServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.services
  .getService({ xAmzTarget: XAmzTargetGetService.Route53AutoNamingV20170314GetService })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetService](src/models/xamz-target-get-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.services.getService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Services.GetServiceError](src/resources/services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.services.getService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Services.GetServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServices(request: Services.ListServicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Services.ListServicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists summary information for all the services that are associated with one or more namespaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.services.listServices({
    xAmzTarget: XAmzTargetListServices.Route53AutoNamingV20170314ListServices,
  });
} catch (err) {
  // TODO: Handle 'err' of type Services.ListServicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.services
  .listServices({ xAmzTarget: XAmzTargetListServices.Route53AutoNamingV20170314ListServices })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListServices](src/models/xamz-target-list-services.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.services.listServices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Services.ListServicesError](src/resources/services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.services.listServices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Services.ListServicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateService(request: Services.UpdateServiceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Services.UpdateServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to perform the following operations: Update the TTL setting for existing DnsRecords configurations Add, update, or delete HealthCheckConfig for a specified service You can't add, update, or delete a HealthCheckCustomConfig configuration. For public and private DNS namespaces, note the following: If you omit any existing DnsRecords or HealthCheckConfig configurations from an UpdateService request, the configurations are deleted from the service. If you omit an existing HealthCheckCustomConfig configuration from an UpdateService request, the configuration isn't deleted from the service. You can't call UpdateService and update settings in the following scenarios: When the service is associated with an HTTP namespace When the service is associated with a shared namespace and contains instances that were registered by Amazon Web Services accounts other than the account making the UpdateService call When you update settings for a service, Cloud Map also updates the corresponding settings in all the records and health checks that were created by using the specified service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.services.updateService({
    xAmzTarget: XAmzTargetUpdateService.Route53AutoNamingV20170314UpdateService,
  });
} catch (err) {
  // TODO: Handle 'err' of type Services.UpdateServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.services
  .updateService({ xAmzTarget: XAmzTargetUpdateService.Route53AutoNamingV20170314UpdateService })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateService](src/models/xamz-target-update-service.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.services.updateService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Services.UpdateServiceError](src/resources/services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.services.updateService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Services.UpdateServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudMapError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

