import { httpFetch } from "../http/client";
import type { Settings } from "./dto";

export function getSettings() {
  return httpFetch<Settings>("/api/settings");
}

export function saveSettings(
  input: Pick<Settings, "timezone" | "studyWindows">,
) {
  return httpFetch<Settings>("/api/settings", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
