import { TSDOWN_CONFIG_PACKAGE_NAME } from "@/constants";

export const tsdownConfigTs = `
import { createLibConfig } from "${TSDOWN_CONFIG_PACKAGE_NAME}";

export default createLibConfig({ tsconfig: "./tsconfig.build.json" });
`.trim();
