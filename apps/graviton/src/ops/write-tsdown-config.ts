import { nodeWriteFileText } from "@little-nebulae/node-fs";
import { join } from "node:path";

import { FILE_NAME_ENUM, PACKAGE_NAME_ENUM } from "@/constants";

export async function writeTsdownConfig({ dirPath }: { dirPath: string }) {
  const path = join(dirPath, FILE_NAME_ENUM.TYPESCRIPT_CONFIG);
  const text = `import { createLibConfig } from "${PACKAGE_NAME_ENUM.LITTLE_NEBULAE.TSDOWN_CONFIG}";

export default createLibConfig();
`;
  const writeResult = await nodeWriteFileText({ path, text });
  return writeResult;
}
