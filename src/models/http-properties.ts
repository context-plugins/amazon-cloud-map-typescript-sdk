import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpProperties = {
  /** The name of an HTTP namespace. */
  httpName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpPropertiesSchema: Schema<HttpProperties> = s.object<HttpProperties>(
  {
    httpName: s.optional(s.string()),
    _keysMap: {
      httpName: "HttpName",
    },
  },
  { additionalProperties: s.json() },
);
