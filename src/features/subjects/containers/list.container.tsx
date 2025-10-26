"use client";
import { useSubjectsList } from "../hooks/useSubjectsList";
import { SubjectsListView } from "../views/list.view";

export default function SubjectsListContainer() {
  const props = useSubjectsList();
  return <SubjectsListView {...props} />;
}
