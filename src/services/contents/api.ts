import { httpFetch } from "../http/client";
import type { ContentDetail } from "./dto";

export function getContent(id: string) {
  return httpFetch<ContentDetail>(`/api/contents/${id}`);
}

export function createContent(input: {
  subjectId: string;
  title: string;
  estConsumeMin: number;
  sourceUrl?: string;
  override?: boolean;
}) {
  return httpFetch<{ id: string }>("/api/contents", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
