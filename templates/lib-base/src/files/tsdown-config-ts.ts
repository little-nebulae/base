import { FILE_NAME_ENUM, TSDOWN_CONFIG_PACKAGE_NAME } from "@/constants";

export const tsdownConfigTs = `
import { createLibConfig } from "${TSDOWN_CONFIG_PACKAGE_NAME}";

export default createLibConfig({ tsconfig: "./${FILE_NAME_ENUM.TS_CONFIG_BUILD}" });
`.trim();
