"use client";
import { SessionView } from "../views/session.view";
import { useSession } from "../hooks/useSession";

export default function SessionContainer({ taskId }: { taskId: string }) {
  const props = useSession(taskId);
  return <SessionView {...props} />;
}
