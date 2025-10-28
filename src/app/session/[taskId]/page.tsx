import SessionContainer from "@/features/session/containers/session.container";

export default async function Page({
  params,
}: {
  params: Promise<{ taskId: string }>;
}) {
  const { taskId } = await params;
  return <SessionContainer taskId={taskId} />;
}
