import {
  cancel,
  intro,
  isCancel,
  log,
  outro,
  select,
  text,
} from "@clack/prompts";
import { join, posix } from "node:path";

import {
  EXIT_CODE_ENUM,
  FILE_NAME_ENUM,
  GENERATION_KIND_ENUM,
  PACKAGE_KIND_ENUM,
  PACKAGE_NAME_PREFIX,
  PARENT_DIR_ENUM,
  PLATFORM_ENUM,
} from "@/constants";
import { generateLib } from "@/ops/generate/lib";
import { parsePnpmWorkspace } from "@/ops/parse/pnpm-workspace";
import { PackageNameSchema } from "@/schemas/package-manifest";

const cwd = process.cwd();

intro(`Initiating Graviton in ${cwd}...`);

const generationKind = await select({
  message: "What would you like to generate?",
  options: [
    { value: GENERATION_KIND_ENUM.PACKAGE, label: "A package" },
    {
      value: GENERATION_KIND_ENUM.CONFIG,
      label: "Configuration for a package",
    },
  ],
});
if (isCancel(generationKind)) {
  cancel("Operation canceled.");
  process.exit(EXIT_CODE_ENUM.FAILURE.INTERRUPTED);
}

switch (generationKind) {
  case "package": {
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

    const { parentDirs, isValidPackageDir } = parsePnpmWorkspaceResult.data;

    const [firstParentDir] = parentDirs;
    if (firstParentDir === undefined) {
      log.error("Graviton only works with monorepos.");
      log.info(
        `Please define your packages in ${FILE_NAME_ENUM.PNPM_WORKSPACE}`,
      );
      outro("Operation failed.");
      process.exit(EXIT_CODE_ENUM.FAILURE.DEFAULT);
    }

    const packageKind = await select({
      message: "What kind of package do you want?",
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
      validate: PackageNameSchema,
    });
    if (isCancel(packageName)) {
      cancel("Operation canceled.");
      process.exit(EXIT_CODE_ENUM.FAILURE.INTERRUPTED);
    }

    const parentDir = await select({
      message: "Where should this package live?",
      options: parentDirs.map((dir) => ({ value: dir })),
      initialValue:
        packageKind === "lib" && parentDirs.includes(PARENT_DIR_ENUM.LIBS)
          ? PARENT_DIR_ENUM.LIBS
          : packageKind === "web" && parentDirs.includes(PARENT_DIR_ENUM.APPS)
            ? PARENT_DIR_ENUM.APPS
            : firstParentDir,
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

    const platform = await select({
      message: "Where will the code run?",
      options: [
        { value: PLATFORM_ENUM.NEUTRAL, label: "Anywhere" },
        { value: PLATFORM_ENUM.NODE, label: "In Node.js" },
        { value: PLATFORM_ENUM.BROWSER, label: "In browsers" },
      ],
    });
    if (isCancel(platform)) {
      cancel("Operation canceled.");
      process.exit(EXIT_CODE_ENUM.FAILURE.INTERRUPTED);
    }

    log.info("Generating files and directories...");
    const packageDirPath = join(cwd, parentDir, packageDir);

    const generateLibResult = await generateLib({
      packageDirPath,
      packageName,
      platform,
    });
    if (!generateLibResult.success) {
      log.error(generateLibResult.error.message);
      outro("Operation failed.");
      process.exit(EXIT_CODE_ENUM.FAILURE.DEFAULT);
    }
    break;
  }
  case "config": {
    log.info("Comming soon...");
  }
}

outro("Operation completed.");
