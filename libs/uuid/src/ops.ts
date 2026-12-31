import { v4, v7 } from "uuid";

import type { Uuid } from "@/types";

export function generateUuidV4() {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return v4() as Uuid<"4">;
}

export function generateUuidV7() {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return v7() as Uuid<"7">;
}
