import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /** The Amazon Resource Name (ARN) of the resource that you want to retrieve tags for. */
  resourceArn: string;
  /** The tag keys to remove from the specified resource. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceArn: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      resourceArn: "ResourceARN",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
