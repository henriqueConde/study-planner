"use client";
import { useRouter } from "next/navigation";

export function useHomeNavigation() {
  const router = useRouter();
  const goToSubjects = () => router.push("/subjects");
  const openSubject = (id: string) => router.push(`/subjects/${id}`);
  return { goToSubjects, openSubject };
}
