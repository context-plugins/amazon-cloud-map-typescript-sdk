import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SoaChange = {
  /** The updated time to live (TTL) for purposes of negative caching. */
  ttl: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const soaChangeSchema: Schema<SoaChange> = s.object<SoaChange>(
  {
    ttl: s.int(),
    _keysMap: {
      ttl: "TTL",
    },
  },
  { additionalProperties: s.json() },
);
