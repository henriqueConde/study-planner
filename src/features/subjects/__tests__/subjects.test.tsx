import { render, screen } from "@testing-library/react";
import SubjectsListContainer from "@/features/subjects/containers/list.container";
import { AppProviders } from "@/test/app-providers";
import type React from "react";

function renderUI() {
  return render(<SubjectsListContainer />, {
    wrapper: AppProviders as React.ComponentType,
  });
}

describe("Subjects list", () => {
  it("shows list", async () => {
    renderUI();
    expect(await screen.findByText("Subjects")).toBeInTheDocument();
    expect(await screen.findByText("Math")).toBeInTheDocument();
  });
});
