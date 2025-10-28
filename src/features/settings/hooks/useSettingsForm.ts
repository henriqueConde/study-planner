"use client";
import { useSettings, useSaveSettings } from "@/services/settings/queries";
import { useEffect, useState } from "react";

export function useSettingsForm() {
  const { data, isLoading } = useSettings();
  const save = useSaveSettings();
  const [timezone, setTimezone] = useState("Europe/Lisbon");
  const [studyWindows, setStudyWindows] = useState<string>(
    "07:00-08:00,19:00-20:00",
  );

  useEffect(() => {
    if (!data) return;
    setTimezone(data.timezone);
    setStudyWindows(
      data.studyWindows?.map((w) => `${w.start}-${w.end}`).join(",") || "",
    );
  }, [data]);

  const onSave = async () => {
    const parsed = (studyWindows || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => {
        const [start, end] = s.split("-");
        return { start, end };
      });
    await save.mutateAsync({ timezone, studyWindows: parsed });
  };

  return {
    isLoading,
    fields: { timezone, studyWindows },
    actions: { setTimezone, setStudyWindows, onSave },
  } as const;
}
