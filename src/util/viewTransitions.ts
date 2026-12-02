const toCssIdent = (value: string) =>
  value.replace(
    /[^a-zA-Z0-9_-]/g,
    char => `_${char.codePointAt(0)?.toString(16) ?? ''}`,
  );

export const postTitleTransitionName = (slug: string) =>
  `post-${toCssIdent(slug)}`;
