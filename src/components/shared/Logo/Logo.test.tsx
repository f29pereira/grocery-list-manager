import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { FIXTURE_SHARED } from "../../../../test/fixtures/groceryListManager.fixtures";
import Logo from "./Logo";

/**
 * Unit test for component: Logo
 */
describe("LogoHomeLink component", () => {
  beforeEach(() => {
    render(<Logo />);
  });

  it("renders a screen reader only label with the app name", () => {
    const mobileLabel = screen.getByTestId("full-name-label");

    expect(mobileLabel).toBeInTheDocument();
    expect(mobileLabel).toHaveClass("sr-only");
  });

  it("renders the app name for mobile and desktop viewports", () => {
    const logoInitials = screen.getByText(FIXTURE_SHARED.logo.initials);
    const logoFullName = screen.getByTestId("full-name");

    expect(logoInitials).toBeVisible();
    expect(logoFullName).toBeVisible();
  });
});
