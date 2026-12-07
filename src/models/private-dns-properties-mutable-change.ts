import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { soaChangeSchema, type SoaChange } from "./soa-change.js";

export type PrivateDnsPropertiesMutableChange = {
  soa: SoaChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateDnsPropertiesMutableChangeSchema: Schema<PrivateDnsPropertiesMutableChange> =
  s.object<PrivateDnsPropertiesMutableChange>(
    {
      soa: soaChangeSchema,
      _keysMap: {
        soa: "SOA",
      },
    },
    { additionalProperties: s.json() },
  );
