"use client";
import { useHomeNavigation } from "../hooks/useHomeNavigation";
import { useSubjectCreation } from "../hooks/useSubjectCreation";
import { useSubjects } from "@/services/subjects/queries";
import { HomeView } from "../views/home.view";

export default function HomeContainer() {
  const nav = useHomeNavigation();
  const subjectCreation = useSubjectCreation();
  const { data: subjects } = useSubjects();

  return (
    <HomeView subjects={subjects} nav={nav} subjectCreation={subjectCreation} />
  );
}
