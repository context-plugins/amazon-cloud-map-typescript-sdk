import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsRecordSchema, type DnsRecord } from "./dns-record.js";

export type DnsConfigChange = {
  /**
   * An array that contains one DnsRecord object for each Route 53 record that you want Cloud Map to
   * create when you register an instance.
   */
  dnsRecords: DnsRecord[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsConfigChangeSchema: Schema<DnsConfigChange> = s.object<DnsConfigChange>(
  {
    dnsRecords: s.array(s.lazy(() => dnsRecordSchema)),
    _keysMap: {
      dnsRecords: "DnsRecords",
    },
  },
  { additionalProperties: s.json() },
);
