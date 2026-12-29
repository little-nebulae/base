import { type } from "arktype";
import validate from "validate-npm-package-name";
import { isValid } from "verkit";

export const PackageNameSchema = type("string").narrow((name, context) => {
  const { validForNewPackages, errors, warnings } = validate(name);
  if (validForNewPackages) {
    return true;
  }
  const expected = "valid npm package name";
  for (const error of errors ?? []) {
    context.addError({
      code: "predicate",
      data: name,
      expected,
      path: [],
      message: error,
    });
  }
  for (const warning of warnings ?? []) {
    context.addError({
      code: "predicate",
      data: name,
      expected,
      path: [],
      message: warning,
    });
  }
  return false;
});

const PackageVersionSchema = type("string").narrow((version) =>
  isValid(version, { loose: false }),
);

export const PackageManifestSchema = type({
  "name?": PackageNameSchema,
  "version?": PackageVersionSchema,
  "license?": "string",
  "files?": "string[]",
  "type?": type.enumerated("commonjs", "module"),
  "sideEffects?": "boolean",
  "publishConfig?": {
    "_auth?": type("string | null"),
    "access?": type.enumerated(null, "restricted", "public", "private"),
    "all?": type("boolean"),
    "allow-directory?": type.enumerated("all", "none", "root"),
    "allow-file?": type.enumerated("all", "none", "root"),
    "allow-git?": type.enumerated("all", "none", "root"),
    "allow-remote?": type.enumerated("all", "none", "root"),
    "allow-same-version?": type("boolean"),
  },
  "scripts?": "Record<string, string>",
  "dependencies?": "Record<string, string>",
  "devDependencies?": "Record<string, string>",
});
export type PackageManifest = typeof PackageManifestSchema.infer;
