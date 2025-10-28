"use client";
import { TodayView } from "../views/today.view";
import { useToday } from "../hooks/useToday";

export default function TodayContainer() {
  const props = useToday();
  return <TodayView {...props} />;
}
