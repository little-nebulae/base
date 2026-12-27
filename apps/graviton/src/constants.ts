export const PACKAGE_NAME_ENUM = {
  LITTLE_NEBULAE: {
    TSDOWN_CONFIG: "@little-nebulae/tsdown-config",
    TYPESCRIPT_CONFIG: "@little-nebulae/typescript-config",
  },
} as const;

export const DIR_NAME_ENUM = {
  SRC: "src",
};

export const FILE_NAME_ENUM = {
  PACKAGE_MANIFEST: "package.json",
  TYPESCRIPT_CONFIG: "tsconfig.json",
  TSDOWN_CONFIG: "tsdown.config.ts",
} as const;

export const JSON_SPACE = 2;
