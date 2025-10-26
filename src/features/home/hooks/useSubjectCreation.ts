"use client";
import React from "react";
import { useCreateSubject } from "@/services/subjects/queries";

export function useSubjectCreation() {
  const [open, setOpen] = React.useState(false);
  const [subjectName, setSubjectName] = React.useState("");
  const [subjectColor, setSubjectColor] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const createSubjectMutation = useCreateSubject();

  const create = async () => {
    setSaving(true);
    try {
      await createSubjectMutation.mutateAsync({
        name: subjectName,
        color: subjectColor || undefined,
      });
      setOpen(false);
      setSubjectName("");
      setSubjectColor("");
    } finally {
      setSaving(false);
    }
  };

  return {
    open,
    saving,
    subjectName,
    subjectColor,
    setOpen,
    setSubjectName,
    setSubjectColor,
    create,
  };
}
