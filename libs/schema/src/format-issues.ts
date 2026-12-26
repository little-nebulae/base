import type { StandardSchemaV1 } from "@standard-schema/spec";

import { getDotPath } from "@standard-schema/utils";

export function formatIssues(
  issues: readonly StandardSchemaV1.Issue[],
): string {
  const lines: string[] = [];

  for (const issue of issues) {
    lines.push(`✖ ${issue.message}`);
    if (issue.path?.length) {
      lines.push(`  → at ${getDotPath(issue.path)}`);
    }
  }

  return lines.join("\n");
}
