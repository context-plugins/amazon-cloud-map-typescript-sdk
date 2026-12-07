import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { soaSchema, type Soa } from "./soa.js";

export type PrivateDnsPropertiesMutable = {
  soa: Soa;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateDnsPropertiesMutableSchema: Schema<PrivateDnsPropertiesMutable> =
  s.object<PrivateDnsPropertiesMutable>(
    {
      soa: soaSchema,
      _keysMap: {
        soa: "SOA",
      },
    },
    { additionalProperties: s.json() },
  );
