"use client";
import { useCompleteTask, useStartTask } from "@/services/tasks/queries";

export function useTaskActions(contentId: string) {
  const startTaskMutation = useStartTask(contentId);
  const completeTaskMutation = useCompleteTask(contentId);

  const startTask = async (taskId?: string) => {
    if (!taskId) return;
    await startTaskMutation.mutateAsync(taskId);
  };

  const completeTask = async (taskId?: string) => {
    if (!taskId) return;
    await completeTaskMutation.mutateAsync(taskId);
  };

  return { startTask, completeTask };
}
