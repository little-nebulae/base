import {
  cancel,
  intro,
  isCancel,
  log,
  outro,
  select,
  text,
} from "@clack/prompts";
import { makeDirRecursively } from "@little-nebulae/node-fs";
import { join, posix } from "node:path";
import validate from "validate-npm-package-name";

import {
  DIR_NAME_ENUM,
  EXIT_CODE_ENUM,
  FILE_NAME_ENUM,
  PACKAGE_KIND_ENUM,
  PACKAGE_NAME_PREFIX,
} from "@/constants";
import { parsePnpmWorkspace } from "@/ops/parse-pnpm-workspace";
import { writePackageManifest } from "@/ops/write-package-manifest";
import { writeTsBuildConfig, writeTsConfig } from "@/ops/write-ts-config";

const cwd = process.cwd();

intro(`Initiating Graviton in ${cwd}...`);

const parsePnpmWorkspaceResult = await parsePnpmWorkspace({ cwd });

if (!parsePnpmWorkspaceResult.success) {
  const parsePnpmWorkspaceError = parsePnpmWorkspaceResult.error;

  if (parsePnpmWorkspaceError.code === "NODE_NO_ENTRY_SYSTEM_ERROR") {
    log.error(`Failed to find ${FILE_NAME_ENUM.PNPM_WORKSPACE} in ${cwd}.`);
    log.info("Graviton only works with monorepos using pnpm workspace.");
  } else if (
    parsePnpmWorkspaceError.code === "YAML_PARSE_ERROR" ||
    parsePnpmWorkspaceError.code === "SCHEMA_VALIDATION_ERROR"
  ) {
    log.error(`Failed to parse ${FILE_NAME_ENUM.PNPM_WORKSPACE} content:`);
    log.error(parsePnpmWorkspaceError.message);
  } else {
    log.error(`Failed to parse ${FILE_NAME_ENUM.PNPM_WORKSPACE}:`);
    log.error(parsePnpmWorkspaceError.message);
  }

  outro("Operation failed.");
  process.exit(EXIT_CODE_ENUM.FAILURE.DEFAULT);
}

const { pnpmWorkspace, parentDirs, isValidPackageDir } =
  parsePnpmWorkspaceResult.data;

if (!pnpmWorkspace.packages || pnpmWorkspace.packages.length === 0) {
  log.error("Graviton only works with monorepos.");
  log.info(`Please define your packages in ${FILE_NAME_ENUM.PNPM_WORKSPACE}`);
  outro("Operation failed.");
  process.exit(EXIT_CODE_ENUM.FAILURE.DEFAULT);
}

const packageKind = await select({
  message: "What would you like to generate?",
  options: [
    { value: PACKAGE_KIND_ENUM.LIB, label: "A library" },
    {
      value: PACKAGE_KIND_ENUM.WEB_APP,
      label: "A web app",
      disabled: true,
      hint: "Coming soon",
    },
  ],
  initialValue: PACKAGE_KIND_ENUM.LIB,
});
if (isCancel(packageKind)) {
  cancel("Operation canceled.");
  process.exit(EXIT_CODE_ENUM.FAILURE.INTERRUPTED);
}

const packageName = await text({
  message: "What is the package's name?",
  initialValue: PACKAGE_NAME_PREFIX,
  validate: (value) => {
    if (value === undefined) {
      return "Package's name must be defined";
    }
    const { validForNewPackages, errors, warnings } = validate(value);
    if (validForNewPackages) {
      return undefined;
    }
    const errorMessage = errors?.join("\n") ?? "";
    const warningMessage = warnings?.join("\n") ?? "";
    return errorMessage + warningMessage;
  },
});
if (isCancel(packageName)) {
  cancel("Operation canceled.");
  process.exit(EXIT_CODE_ENUM.FAILURE.INTERRUPTED);
}

const parentDir = await select({
  message: "Where should this package live?",
  options: parentDirs.map((dir) => ({ value: dir })),
});
if (isCancel(parentDir)) {
  cancel("Operation canceled.");
  process.exit(EXIT_CODE_ENUM.FAILURE.INTERRUPTED);
}

const defaultPackageDir = packageName.startsWith(PACKAGE_NAME_PREFIX)
  ? packageName.slice(PACKAGE_NAME_PREFIX.length)
  : packageName;
const packageDir = await text({
  message: "What is the name of this package's directory?",
  defaultValue: defaultPackageDir,
  initialValue: defaultPackageDir,
  validate: (value) => {
    if (value === undefined || value.length === 0) {
      // Let empty input fallbacks to defaultValue
      return undefined;
    }
    if (isValidPackageDir(posix.join(parentDir, value))) {
      return undefined;
    }
    return "Invalid directory";
  },
});
if (isCancel(packageDir)) {
  cancel("Operation canceled.");
  process.exit(EXIT_CODE_ENUM.FAILURE.INTERRUPTED);
}
log.info(`Package's directory: ${packageDir}`);

log.info("Generating files and directories...");
const packageDirPath = join(cwd, parentDir, packageDir);

const makeSrcResult = await makeDirRecursively({
  path: join(packageDirPath, DIR_NAME_ENUM.SRC),
});
if (!makeSrcResult.success) {
  log.error(makeSrcResult.error.message);
  outro("Operation failed.");
  process.exit(EXIT_CODE_ENUM.FAILURE.DEFAULT);
}

const writePackageManifestResult = await writePackageManifest({
  packageDirPath,
  name: packageName,
});
if (!writePackageManifestResult.success) {
  log.error(writePackageManifestResult.error.message);
  outro("Operation failed.");
  process.exit(EXIT_CODE_ENUM.FAILURE.DEFAULT);
}

const writeTsConfigResult = await writeTsConfig({ packageDirPath });
if (!writeTsConfigResult.success) {
  log.error(writeTsConfigResult.error.message);
  outro("Operation failed.");
  process.exit(EXIT_CODE_ENUM.FAILURE.DEFAULT);
}

const writeTsBuildConfigResult = await writeTsBuildConfig({ packageDirPath });
if (!writeTsBuildConfigResult.success) {
  log.error(writeTsBuildConfigResult.error.message);
  outro("Operation failed.");
  process.exit(EXIT_CODE_ENUM.FAILURE.DEFAULT);
}

outro("Operation completed.");
