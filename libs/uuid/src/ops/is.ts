import { validate, version } from "uuid";

import type { Uuid } from "@/types";

export function isUuid(text: string): text is Uuid {
  return validate(text);
}

export function isUuidV4(text: string): text is Uuid<"4"> {
  return validate(text) && version(text) === 4;
}

export function isUuidV7(text: string): text is Uuid<"7"> {
  return validate(text) && version(text) === 7;
}
