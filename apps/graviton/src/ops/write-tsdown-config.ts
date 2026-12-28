import { nodeWriteFileText } from "@little-nebulae/node-fs";
import { join } from "node:path";

import { FILE_NAME_ENUM, PACKAGE_NAME_ENUM } from "@/constants";

export async function writeTsdownConfig({
  packageDirPath,
}: {
  packageDirPath: string;
}) {
  const path = join(packageDirPath, FILE_NAME_ENUM.TS_CONFIG);
  const text = `import { createLibConfig } from "${PACKAGE_NAME_ENUM.LITTLE_NEBULAE.TSDOWN_CONFIG}";

export default createLibConfig({ tsconfig: "./${FILE_NAME_ENUM.TS_BUILD_CONFIG}" });
`;
  const writeResult = await nodeWriteFileText({ path, text });
  return writeResult;
}
