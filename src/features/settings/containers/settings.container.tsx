"use client";
import { SettingsView } from "../views/settings.view";
import { useSettingsForm } from "../hooks/useSettingsForm";

export default function SettingsContainer() {
  const props = useSettingsForm();
  return <SettingsView {...props} />;
}
