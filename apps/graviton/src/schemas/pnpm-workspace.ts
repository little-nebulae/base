import { z } from "zod";

export const PnpmWorkspaceSchema = z.object({
  packages: z.string().array().exactOptional(),
  catalog: z.record(z.string(), z.string()).exactOptional(),
});
export type PnpmWorkspace = z.infer<typeof PnpmWorkspaceSchema>;
