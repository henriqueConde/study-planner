export type FindClarityStatus = (
  contentId: string,
) => Promise<"Todo" | "Doing" | "Done" | undefined>;

export async function isClarityDone(
  contentId: string,
  findStatus: FindClarityStatus,
) {
  const status = await findStatus(contentId);
  return status === "Done";
}
