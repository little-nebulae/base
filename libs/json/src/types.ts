import type { SerovalJSON } from "seroval";
import type { Tagged } from "type-fest";

export type SerovalJsonOfTagName = "SerovalJsonOf";
export type SerovalJsonOf<T> = Tagged<SerovalJSON, SerovalJsonOfTagName, T>;
