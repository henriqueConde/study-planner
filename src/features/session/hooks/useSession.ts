"use client";
import { useCallback, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useStartTask,
  useCompleteTask,
  useTaskById,
} from "@/services/tasks/queries";
import {
  useUploadAudio,
  useCreateText,
  useCreateDrill,
} from "@/services/artifacts/queries";
import { useSessionNavigation } from "./useSessionNavigation";
import { useRecorder } from "@/features/session/hooks/useRecorder";

export type SessionViewProps = {
  isLoading: boolean;
  header: {
    subjectName?: string;
    contentTitle?: string;
    kind: string;
    subtype?: string;
  } | null;
  durationMin: number;
  timer: {
    secondsLeft: number;
    isRunning: boolean;
    start: () => void;
    pause: () => void;
    reset: (min: number) => void;
    setMinutes: (min: number) => void;
  };
  artifacts: {
    audio: ReturnType<typeof useRecorder>;
    text: { value: string; set: (v: string) => void };
    drills: { done: boolean; toggle: () => void };
  };
  limiter: { count: number; bump: () => void };
  actions: {
    start: () => Promise<void>;
    complete: () => Promise<void>;
    cancel: () => void;
  };
};

export function useSession(taskId: string): SessionViewProps {
  const router = useRouter();
  const { backTo } = useSessionNavigation();

  const { data: task, isLoading } = useTaskById(taskId);

  const startMutation = useStartTask(task?.contentId ?? "");
  const completeMutation = useCompleteTask(task?.contentId ?? "");

  const [minutes, setMinutes] = useState<number>(task?.durationMin ?? 10);
  const [secondsLeft, setSecondsLeft] = useState<number>(
    (task?.durationMin ?? 10) * 60,
  );
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const tick = useCallback(() => {
    setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
  }, []);

  const start = useCallback(() => {
    if (intervalRef.current != null) return;
    setIsRunning(true);
    intervalRef.current = window.setInterval(tick, 1000);
  }, [tick]);

  const pause = useCallback(() => {
    if (intervalRef.current != null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  }, []);

  const reset = useCallback(
    (min: number) => {
      pause();
      setMinutes(min);
      setSecondsLeft(min * 60);
    },
    [pause],
  );

  const audio = useRecorder();
  const uploadAudio = useUploadAudio(taskId);
  const createText = useCreateText(taskId);
  const createDrill = useCreateDrill(taskId);
  const [text, setText] = useState<string>("");
  const [drillDone, setDrillDone] = useState<boolean>(false);

  const [limiterCount, setLimiterCount] = useState(0);
  const bumpLimiter = useCallback(() => setLimiterCount((c) => c + 1), []);

  const header = useMemo(() => {
    if (!task) return null;
    return {
      subjectName: task.subjectName,
      contentTitle: task.contentTitle,
      kind: task.kind,
      subtype: task.subtype ?? undefined,
    };
  }, [task]);

  const ensureStarted = useCallback(async () => {
    if (task?.status === "Todo") {
      await startMutation.mutateAsync(taskId);
    }
  }, [startMutation, task?.status, taskId]);

  const complete = useCallback(async () => {
    // Upload artifacts if present
    if (audio.blob) {
      await uploadAudio.mutateAsync(audio.blob);
    }
    if (text) {
      await createText.mutateAsync(text);
    }
    if (drillDone) {
      await createDrill.mutateAsync();
    }
    // Minimal validation: reviews require either audio or text
    if (task?.kind === "Review") {
      if (!audio.blob && !text) return;
    }
    await completeMutation.mutateAsync(taskId);
    router.push(backTo);
  }, [
    audio.blob,
    backTo,
    completeMutation,
    createDrill,
    createText,
    drillDone,
    router,
    task?.kind,
    taskId,
    text,
    uploadAudio,
  ]);

  const cancel = useCallback(() => {
    router.push(backTo);
  }, [backTo, router]);

  return {
    isLoading,
    header,
    durationMin: minutes,
    timer: {
      secondsLeft,
      isRunning,
      start,
      pause,
      reset,
      setMinutes: (m: number) => reset(m),
    },
    artifacts: {
      audio,
      text: { value: text, set: setText },
      drills: { done: drillDone, toggle: () => setDrillDone((d) => !d) },
    },
    limiter: { count: limiterCount, bump: bumpLimiter },
    actions: {
      start: ensureStarted,
      complete,
      cancel,
    },
  };
}
