import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { mkdir } from "node:fs/promises";

export async function makeDirRecursively({ path }: { path: string }) {
  try {
    const createdPath = await mkdir(path, { recursive: true });
    return createSuccess(createdPath);
  } catch (cause) {
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({
          operation: `make directory recursively at ${path}`,
        }),
        cause,
        meta: null,
      }),
    );
  }
}
