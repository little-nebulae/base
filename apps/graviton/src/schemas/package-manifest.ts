import { type } from "arktype";
import validate from "validate-npm-package-name";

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

export const PackageManifestSchema = type({
  "name?": PackageNameSchema,
});
