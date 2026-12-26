import type { PackageJson } from "type-fest";

import { TYPESCRIPT_CONFIG_PACKAGE_NAME } from "@/constants";

export function createPackageJson({ name }: { name: string }) {
  const packageJson = {
    name,
    version: "0.1.0",
    license: "MIT",
    files: ["dist"],
    type: "module",
    sideEffects: false,
    exports: {
      ".": "./dist/index.js",
      "./package.json": "./package.json",
    },
    publishConfig: {
      access: "public",
      tag: "latest",
    },
    scripts: {
      build: "tsdown",
      try: "oxnode ./src/try.ts",
    },
    devDependencies: {
      "@arethetypeswrong/core": "catalog:",
      "@little-nebulae/tsdown-config": "workspace:*",
      [TYPESCRIPT_CONFIG_PACKAGE_NAME]: "workspace:*",
      "@oxc-node/cli": "catalog:",
      "@types/node": "catalog:",
      publint: "catalog:",
      tsdown: "catalog:",
      typescript: "catalog:",
    },
  } satisfies PackageJson;

  return packageJson;
}
