import type { TsConfigJson } from "type-fest";

export const tsConfigJson = {
  extends: "@little-nebulae/typescript-config/base.json",
  compilerOptions: {
    types: ["node"],
    paths: {
      "@/*": ["./src/*"],
    },
  },
  include: ["src/**/*", "tsdown.config.ts"],
} satisfies TsConfigJson;
