"use client";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import { useSubjectContentCreation } from "../hooks/useSubjectContentCreation";
import { SubjectDetailView } from "../views/detail.view";

export default function SubjectDetailContainer() {
  const params = useParams();
  const subjectId = useMemo(() => String(params?.id ?? ""), [params]);
  const creation = useSubjectContentCreation(subjectId);
  return <SubjectDetailView creation={creation} />;
}
