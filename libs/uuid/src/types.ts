import type { Tagged } from "type-fest";

export type UuidTagName = "Uuid";

export type UuidVersion = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";

export type Uuid<T extends UuidVersion | undefined = undefined> = Tagged<
  `${string}-${string}-${string}-${string}-${string}`,
  UuidTagName,
  { version: T }
>;
