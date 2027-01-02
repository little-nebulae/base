export const LOG_LEVEL_ENUM = {
  DEBUG: "debug",
  INFO: "info",
  WARN: "warn",
  ERROR: "error",
  FATAL: "fatal",
} as const;

export const DEFAULT_MINIMUM_LOG_LEVEL_ENUM: {
  readonly DEVELOPMENT: "debug";
  readonly PRODUCTION: "warn";
} = {
  DEVELOPMENT: LOG_LEVEL_ENUM.DEBUG,
  PRODUCTION: LOG_LEVEL_ENUM.WARN,
} as const;
