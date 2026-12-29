import { cancel, intro, isCancel, log, select } from "@clack/prompts";

import { EXIT_CODE_ENUM, GENERATION_KIND_ENUM } from "@/constants";
import { generatePackage } from "@/flows/generate-package";

const cwd = process.cwd();

intro(`Initiating Graviton in ${cwd}...`);

const generationKind = await select({
  message: "What would you like to generate?",
  options: [
    { value: GENERATION_KIND_ENUM.PACKAGE, label: "A package" },
    {
      value: GENERATION_KIND_ENUM.CONFIG,
      label: "Configuration for a package",
    },
  ],
});
if (isCancel(generationKind)) {
  cancel("Operation canceled.");
  process.exit(EXIT_CODE_ENUM.FAILURE.INTERRUPTED);
}

switch (generationKind) {
  case "package": {
    await generatePackage({ cwd });
    break;
  }
  case "config": {
    log.info("Comming soon...");
  }
}
