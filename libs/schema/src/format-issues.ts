import type { StandardSchemaV1 } from "@standard-schema/spec";

import { getDotPath } from "@standard-schema/utils";

export function formatIssues(
  issues: readonly StandardSchemaV1.Issue[],
): string {
  const lines: string[] = [];

  // sort by path length
  const sortedIssues = issues.toSorted(
    (a, b) => (a.path ?? []).length - (b.path ?? []).length,
  );

  for (const issue of sortedIssues) {
    lines.push(`✖ ${issue.message}`);
    if (issue.path && issue.path.length > 0) {
      lines.push(`  → at ${getDotPath(issue)}`);
    }
  }

  return lines.join("\n");
}
