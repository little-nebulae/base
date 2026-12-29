export const EXAMPLE = "example";

export function createExample<TSubject extends string>({
  subject,
}: {
  subject: TSubject;
}): `${TSubject} ${typeof EXAMPLE}` {
  return `${subject} ${EXAMPLE}`;
}

export class Example<TSubject extends string> {
  subject: TSubject;

  constructor({ subject }: { subject: TSubject }) {
    this.subject = subject;
  }

  create(): `${TSubject} ${typeof EXAMPLE}` {
    return createExample({ subject: this.subject });
  }
}
