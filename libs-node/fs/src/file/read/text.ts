import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/result";

import {
  composeErrorMessage,
  isError,
  UnexpectedError,
} from "@little-nebulae/error";
import {
  isNodeErrnoException,
  NodeSystemError,
} from "@little-nebulae/node-error";
import {
  createDetailedFailure,
  createDetailedSuccess,
} from "@little-nebulae/result";
import { readFile } from "node:fs/promises";
import { basename } from "node:path";

import { NODE_FS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export async function nodeReadFileText({
  path,
}: {
  path: string;
}): AsyncDetailedResult<
  { path: string },
  { data: string; children: [] },
  { error: NodeSystemError<"NO_ENTRY"> | UnexpectedError; children: [] }
> {
  const details = {
    source: "libs-node/fs/src/file/read/text.ts",
    input: { path },
    children: [],
  } satisfies ResultDetails<{ path: string }, []>;

  try {
    const text = await readFile(path, {
      encoding: NODE_FS_DEFAULT_CHARACTER_ENCODING,
    });
    return createDetailedSuccess({ details, data: text });
  } catch (error) {
    const operation = `read file's text at ${path}`;
    if (isError(error) && isNodeErrnoException(error)) {
      if (NodeSystemError.isCause("NO_ENTRY", error)) {
        return createDetailedFailure({
          details,
          error: new NodeSystemError({
            message: composeErrorMessage({
              operation,
              reason: `the file ${basename(path)} or a directory component in ${path} does not exist or is a dangling symbolic link`,
            }),
            shortCode: "NO_ENTRY",
            cause: error,
            meta: null,
          }),
        });
      }
    }
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
        meta: null,
      }),
    });
  }
}
