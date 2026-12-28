import type { UnexpectedError } from "@little-nebulae/error";
import type { NodeSystemError } from "@little-nebulae/node-error";
import type { AsyncResult } from "@little-nebulae/result";
import type { YamlParseError } from "@little-nebulae/yaml";

import { nodeReadFileText } from "@little-nebulae/node-fs";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { SchemaValidationError } from "@little-nebulae/schema";
import { yamlParse } from "@little-nebulae/yaml";
import { ArkErrors } from "arktype";
import { join, posix } from "node:path";
import picomatch from "picomatch";

import type { PnpmWorkspace } from "@/schemas/pnpm-workspace";

import { FILE_NAME_ENUM } from "@/constants";
import { PnpmWorkspaceSchema } from "@/schemas/pnpm-workspace";

function cleanPattern(pattern: string) {
  const normalizedPattern = posix.normalize(pattern);
  return normalizedPattern.endsWith("/")
    ? normalizedPattern.slice(0, -1)
    : normalizedPattern;
}

function parsePackagesField(packages: string[] = []) {
  const includePatterns = packages
    .filter((pattern) => !pattern.startsWith("!"))
    .map((pattern) => cleanPattern(pattern));
  const excludePatterns = packages
    .filter((pattern) => pattern.startsWith("!"))
    .map((pattern) => cleanPattern(pattern.slice(1)));

  const parentDirs = [
    ...new Set(
      includePatterns
        .map((pattern) => picomatch.scan(pattern))
        .filter((scanned) => scanned.isGlob)
        .map((scanned) => scanned.base || "."),
    ),
  ];

  const isIncluded = picomatch(includePatterns);
  const isExcluded = picomatch(excludePatterns);

  function isValidPackageDir(packageDir: string) {
    const cleaned = cleanPattern(packageDir);
    return isIncluded(cleaned) && !isExcluded(cleaned);
  }

  return { parentDirs, isValidPackageDir };
}

export async function parsePnpmWorkspace({ cwd }: { cwd: string }): AsyncResult<
  {
    pnpmWorkspace: PnpmWorkspace;
    parentDirs: string[];
    isValidPackageDir: (packageDir: string) => boolean;
  },
  | NodeSystemError<"NO_ENTRY">
  | YamlParseError
  | SchemaValidationError<ArkErrors>
  | UnexpectedError
> {
  const path = join(cwd, FILE_NAME_ENUM.PNPM_WORKSPACE);
  const readFileResult = await nodeReadFileText({ path });
  if (!readFileResult.success) {
    return readFileResult;
  }
  const text = readFileResult.data;

  const parseYamlResult = yamlParse({ source: text });
  if (!parseYamlResult.success) {
    return parseYamlResult;
  }
  const value = parseYamlResult.data;

  const validateResult = PnpmWorkspaceSchema(value);
  if (validateResult instanceof ArkErrors) {
    return createFailure(
      new SchemaValidationError({
        message: validateResult.summary,
        cause: validateResult,
        vendor: PnpmWorkspaceSchema["~standard"].vendor,
      }),
    );
  }
  const { packages } = validateResult;

  const { parentDirs, isValidPackageDir } = parsePackagesField(packages);

  return createSuccess({
    pnpmWorkspace: validateResult,
    parentDirs,
    isValidPackageDir,
  });
}
