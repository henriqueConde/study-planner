"use client";
import React from "react";
import { useCreateContent } from "@/services/contents/queries";

export function useSubjectContentCreation(subjectId: string) {
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [duration, setDuration] = React.useState(20);
  const [sourceUrl, setSourceUrl] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const createContentMutation = useCreateContent();

  const create = async (override = false) => {
    try {
      setLoading(true);
      setError(null);
      await createContentMutation.mutateAsync({
        subjectId,
        title,
        estConsumeMin: duration,
        sourceUrl: sourceUrl || undefined,
        override,
      });
      setOpen(false);
      setTitle("");
      setDuration(20);
      setSourceUrl("");
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg || "Failed to create content");
    } finally {
      setLoading(false);
    }
  };

  return {
    open,
    setOpen,
    title,
    setTitle,
    duration,
    setDuration,
    sourceUrl,
    setSourceUrl,
    loading,
    error,
    create,
  };
}
