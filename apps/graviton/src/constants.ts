import type { ValueOf } from "type-fest";

import { constants } from "node:os";

export const GENERATION_KIND_ENUM = {
  PACKAGE: "package",
  CONFIG: "config",
} as const;

export const PACKAGE_SCOPE = "little-nebulae";
export const PACKAGE_NAME_PREFIX = `@${PACKAGE_SCOPE}/`;

export const PACKAGE_NAME_ENUM = {
  LITTLE_NEBULAE: {
    TSDOWN_CONFIG: "@little-nebulae/tsdown-config",
    TS_CONFIG: "@little-nebulae/typescript-config",
  },
} as const;

export const DIR_NAME_ENUM = {
  SRC: "src",
};

export const FILE_NAME_ENUM = {
  PNPM_WORKSPACE: "pnpm-workspace.yaml",
  PACKAGE_MANIFEST: "package.json",
  TS_CONFIG: "tsconfig.json",
  TS_BUILD_CONFIG: "tsconfig.build.json",
  TSDOWN_CONFIG: "tsdown.config.ts",
} as const;

export const JSON_SPACE = 2;

export const EXIT_CODE_ENUM = {
  SUCCESS: 0,
  FAILURE: {
    DEFAULT: 1,
    INTERRUPTED: 128 + constants.signals.SIGINT,
  },
} as const;

export const PACKAGE_KIND_ENUM = {
  LIB: "lib",
  WEB_APP: "web",
} as const;

export const PARENT_DIR_ENUM = {
  APPS: "apps",
  LIBS: "libs",
} as const;

export const PLATFORM_ENUM = {
  NEUTRAL: "neutral",
  BROWSER: "browser",
  NODE: "node",
} as const;
export type Platform = ValueOf<typeof PLATFORM_ENUM>;
