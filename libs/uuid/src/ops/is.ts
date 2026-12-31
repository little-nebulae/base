import { validate } from "uuid";

import type { Uuid } from "@/types";

export function isUuid(text: string): text is Uuid {
  return validate(text);
}
