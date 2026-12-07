import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { soaSchema, type Soa } from "./soa.js";

export type PublicDnsPropertiesMutable = {
  soa: Soa;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicDnsPropertiesMutableSchema: Schema<PublicDnsPropertiesMutable> =
  s.object<PublicDnsPropertiesMutable>(
    {
      soa: soaSchema,
      _keysMap: {
        soa: "SOA",
      },
    },
    { additionalProperties: s.json() },
  );
