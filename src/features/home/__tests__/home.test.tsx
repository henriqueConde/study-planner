import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HomeContainer from "@/features/home/containers/home.container";
import { AppProviders } from "@/test/app-providers";
import type React from "react";

function renderUI() {
  return render(<HomeContainer />, {
    wrapper: AppProviders as React.ComponentType,
  });
}

describe("Home", () => {
  it("renders subjects and opens dialog", async () => {
    renderUI();

    expect(await screen.findByText(/Your Subjects/i)).toBeInTheDocument();
    expect(await screen.findByText("Math")).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", { name: /Create Subject/i }),
    );
    expect(await screen.findByText(/New Subject/i)).toBeInTheDocument();
  });
});
