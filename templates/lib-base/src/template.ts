import { createTemplate } from "bingo";

import { FILE_NAME_ENUM } from "@/constants";
import { tsConfigBuildJson, tsConfigJson } from "@/files/tsconfig-json";
import { tsdownConfigTs } from "@/files/tsdown-config-ts";

const template = createTemplate({
  produce: () => ({
    files: {
      [FILE_NAME_ENUM.TS_CONFIG]: JSON.stringify(tsConfigJson, null, 2),
      [FILE_NAME_ENUM.TS_CONFIG_BUILD]: JSON.stringify(
        tsConfigBuildJson,
        null,
        2,
      ),
      [FILE_NAME_ENUM.TSDOWN_CONFIG]: tsdownConfigTs,
    },
  }),
});

export default template;

export const { createConfig } = template;
