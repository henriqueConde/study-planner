import { render, screen } from "@testing-library/react";
import ContentDetailContainer from "@/features/contents/containers/detail.container";
import { AppProviders } from "@/test/app-providers";
import { vi } from "vitest";
import type React from "react";

vi.mock("next/navigation", async () => {
  const actual = (await vi.importActual(
    "next/navigation",
  )) as typeof import("next/navigation");
  return {
    ...actual,
    useParams: () => ({ id: "c1" }),
  };
});

describe("Content detail", () => {
  it("renders content and tasks", async () => {
    render(<ContentDetailContainer />, {
      wrapper: AppProviders as React.ComponentType,
    });
    expect(
      await screen.findByRole("heading", { name: "Content c1" }),
    ).toBeInTheDocument();
    // Clarity appears in Stepper and Section; verify the section label specifically
    expect(await screen.findAllByText(/Clarity/i)).toHaveLength(2);
  });
});
