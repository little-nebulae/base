import type { AsyncResult } from "@little-nebulae/result";

import {
  composeErrorMessage,
  isError,
  UnexpectedError,
} from "@little-nebulae/error";
import {
  isNodeErrnoException,
  NodeSystemError,
} from "@little-nebulae/node-error";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { readFile } from "node:fs/promises";
import { basename } from "node:path";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function nodeReadFileText({
  path,
}: {
  path: string;
}): AsyncResult<string, NodeSystemError<"NO_ENTRY"> | UnexpectedError> {
  try {
    const text = await readFile(path, {
      encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
    });
    return createSuccess(text);
  } catch (error) {
    const operation = `read file's text at ${path}`;
    if (isError(error) && isNodeErrnoException(error)) {
      if (NodeSystemError.isCause("NO_ENTRY", error)) {
        return createFailure(
          new NodeSystemError({
            message: composeErrorMessage({
              operation,
              reason: `the file ${basename(path)} or a directory component in ${path} does not exist or is a dangling symbolic link`,
            }),
            shortCode: "NO_ENTRY",
            cause: error,
            meta: null,
          }),
        );
      }
    }
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
        meta: null,
      }),
    );
  }
}
