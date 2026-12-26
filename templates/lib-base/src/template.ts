import { createTemplate } from "bingo";
import { z } from "zod";

import { FILE_NAME_ENUM, SOURCE_DIRECTORY_NAME } from "@/constants";
import { createPackageJson } from "@/files/package-json";
import { tsConfigBuildJson, tsConfigJson } from "@/files/tsconfig-json";
import { tsdownConfigTs } from "@/files/tsdown-config-ts";

const template = createTemplate({
  options: {
    name: z.string().nonempty(),
  },
  produce: ({ options: { name } }) => ({
    files: {
      [SOURCE_DIRECTORY_NAME]: {},
      [FILE_NAME_ENUM.PACKAGE_JSON]: JSON.stringify(
        createPackageJson({ name }),
        null,
        2,
      ),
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
