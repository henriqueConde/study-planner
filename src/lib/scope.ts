export type CountOpenTasksBySubject = (subjectId: string) => Promise<number>;

export async function canCreateNewContent(
  subjectId: string,
  countFn: CountOpenTasksBySubject,
  limit = 3,
) {
  const open = await countFn(subjectId);
  return open < limit;
}
