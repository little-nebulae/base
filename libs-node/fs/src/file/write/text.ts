import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/result";

import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";
import {
  createDetailedFailure,
  createDetailedSuccess,
} from "@little-nebulae/result";
import { writeFile } from "node:fs/promises";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function nodeWriteFileText({
  path,
  text,
}: {
  path: string;
  text: string;
}): AsyncDetailedResult<
  { path: string; text: string },
  { data: void; children: [] },
  { error: UnexpectedError; children: [] }
> {
  const details = {
    source: "libs-node/fs/src/file/write/text.ts",
    input: { path, text },
    children: [],
  } satisfies ResultDetails<{ path: string; text: string }, []>;

  try {
    const data = await writeFile(path, text, {
      encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
    });
    return createDetailedSuccess({ details, data });
  } catch (cause) {
    const operation = `write text to file at ${path}`;
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause,
        meta: null,
      }),
    });
  }
}
