import type { SerovalJSON } from "seroval";
import type { JsonValue } from "type-fest";

export function jsonStringifyLosslessly({
  value,
  space = 2,
}: {
  value: JsonValue | SerovalJSON;
  space?: string | number;
}) {
  return JSON.stringify(value, null, space);
}
