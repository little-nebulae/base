import { z } from "zod";

export const PnpmWorkspaceSchema = z.object({
  packages: z.string().array().exactOptional(),
  catalog: z.record(z.string(), z.string()).exactOptional(),
  savePrefix: z.enum(["^", "~", "", "="]).exactOptional().default("^"),
});
export type PnpmWorkspace = z.infer<typeof PnpmWorkspaceSchema>;
