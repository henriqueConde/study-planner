import { httpFetch } from "../http/client";
import type { Subject } from "./dto";

export function listSubjects() {
  return httpFetch<Subject[]>("/api/subjects");
}

export function createSubject(input: { name: string; color?: string }) {
  return httpFetch<Subject>("/api/subjects", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
