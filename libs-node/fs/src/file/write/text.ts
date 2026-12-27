import type { AsyncResult } from "@little-nebulae/result";

import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { writeFile } from "node:fs/promises";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function nodeWriteFileText({
  path,
  text,
}: {
  path: string;
  text: string;
}): AsyncResult<void, UnexpectedError> {
  try {
    const data = await writeFile(path, text, {
      encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
    });
    return createSuccess(data);
  } catch (error) {
    const operation = `write text to file at ${path}`;
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
        meta: null,
      }),
    );
  }
}
