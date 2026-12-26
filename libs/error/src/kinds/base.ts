export type BaseErrorMeta = Record<string, unknown> | null;

export interface BaseErrorCore<
  TCode extends string,
  TMeta extends BaseErrorMeta,
> {
  code: TCode;
  message: string;
  meta: TMeta;
}
export type AnyBaseErrorCore = BaseErrorCore<string, BaseErrorMeta>;

export abstract class BaseError<
  TCode extends string,
  TCause,
  TMeta extends BaseErrorMeta,
>
  extends Error
  implements BaseErrorCore<TCode, TMeta>
{
  abstract readonly code: TCode;
  declare cause: TCause;
  readonly meta: TMeta;

  constructor({
    message,
    cause,
    meta,
  }: {
    message: string;
    cause: TCause;
    meta: TMeta;
  }) {
    super(message, { cause });
    this.name = "BaseError";
    this.meta = meta;
  }

  getCore(): BaseErrorCore<TCode, TMeta> {
    return { code: this.code, message: this.message, meta: this.meta };
  }
}
