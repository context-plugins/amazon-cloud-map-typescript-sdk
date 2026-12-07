import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Instances } from "./resources/instances.js";
import { Namespaces } from "./resources/namespaces.js";
import { Operations } from "./resources/operations.js";
import { ServiceAttribute } from "./resources/service-attribute.js";
import { Services } from "./resources/services.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Cloud Map. 5 operation(s).
 */
export class AmazonCloudMapClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #instances?: Instances;
  #namespaces?: Namespaces;
  #operations?: Operations;
  #serviceAttribute?: ServiceAttribute;
  #services?: Services;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CLOUD_MAP_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCloudMapClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get instances(): Instances {
    return (this.#instances ??= new Instances(this.#rawClient, this.#servers, this.#auth));
  }

  get namespaces(): Namespaces {
    return (this.#namespaces ??= new Namespaces(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get serviceAttribute(): ServiceAttribute {
    return (this.#serviceAttribute ??= new ServiceAttribute(this.#rawClient, this.#servers, this.#auth));
  }

  get services(): Services {
    return (this.#services ??= new Services(this.#rawClient, this.#servers, this.#auth));
  }
}
