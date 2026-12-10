export const not =
  <A extends unknown[]>(predicate: (...args: A) => boolean) =>
  (...args: A): boolean =>
    !predicate(...args);

export const and =
  <A extends unknown[]>(...predicates: readonly ((...args: A) => boolean)[]) =>
  (...args: A): boolean =>
    predicates.every((predicate) => predicate(...args));

export const or =
  <P extends (...args: never[]) => boolean>(...predicates: readonly P[]) =>
  (...args: Parameters<P>): boolean =>
    predicates.some((predicate) => predicate(...args));
