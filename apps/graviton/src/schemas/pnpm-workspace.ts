import { type } from "arktype";

export const PnpmWorkspaceSchema = type({
  "packages?": "string[]",
  "catalog?": "Record<string, string>",
  savePrefix: type.enumerated("^", "~", "", "=").default("^"),
});
export type PnpmWorkspace = typeof PnpmWorkspaceSchema.infer;
