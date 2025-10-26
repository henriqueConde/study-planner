"use client";
import { useRouter } from "next/navigation";
import { useSubjects } from "@/services/subjects/queries";

export function useSubjectsList() {
  const router = useRouter();
  const { data, isLoading, error } = useSubjects();

  const goHome = () => router.push("/");
  const openSubject = (id: string) => router.push(`/subjects/${id}`);

  return {
    data,
    isLoading,
    error,
    goHome,
    openSubject,
  };
}
