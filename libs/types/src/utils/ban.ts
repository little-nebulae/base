export type Ban<
  T,
  Banned,
  Message extends string = "This type is not allowed",
> = [Extract<T, Banned>] extends [never] ? unknown : Message;
