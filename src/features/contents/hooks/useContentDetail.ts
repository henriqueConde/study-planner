"use client";
import { useParams } from "next/navigation";
import { useContent } from "@/services/contents/queries";

export function useContentDetail() {
  const params = useParams();
  const id = String(params?.id ?? "");
  const { data, isLoading, error } = useContent(id);

  const clarityDone = (data?.tasks.clarity?.[0]?.status ?? "Todo") === "Done";
  const steps = ["Clarity", "Production", "Reviews"];
  const activeStep = clarityDone ? 1 : 0;

  return { id, data, isLoading, error, clarityDone, steps, activeStep };
}
