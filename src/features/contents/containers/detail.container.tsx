"use client";
import { useContentDetail } from "../hooks/useContentDetail";
import { useTaskActions } from "../hooks/useTaskActions";
import { ContentDetailView } from "../views/detail.view";

export default function ContentDetailContainer() {
  const { id, data, isLoading, error, clarityDone, steps, activeStep } =
    useContentDetail();
  const { startTask, completeTask } = useTaskActions(id);

  return (
    <ContentDetailView
      data={data}
      isLoading={isLoading}
      error={error}
      clarityDone={clarityDone}
      steps={steps}
      activeStep={activeStep}
      startTask={startTask}
      completeTask={completeTask}
    />
  );
}
