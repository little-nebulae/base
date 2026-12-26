import { createTemplate } from "bingo";

import { tsConfigBuildJson, tsConfigJson } from "@/files/tsconfig-json";
import { tsdownConfigTs } from "@/files/tsdown-config-ts";

const template = createTemplate({
  produce: () => ({
    files: {
      "tsconfig.json": JSON.stringify(tsConfigJson, null, 2),
      "tsconfig.build.json": JSON.stringify(tsConfigBuildJson, null, 2),
      "tsdown.config.ts": tsdownConfigTs,
    },
  }),
});

export default template;

export const { createConfig } = template;
