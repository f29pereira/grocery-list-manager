import { describe, beforeEach, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_SHARED } from "../../../../test/fixtures/groceryListManager.fixtures";
import Credits from "./Credits";

/**
 * Unit test for component: Credits
 */
describe("Credits component", () => {
  beforeEach(() => {
    render(
      <I18nextProvider i18n={i18n}>
        <Credits />
      </I18nextProvider>,
    );
  });

  it("renders a screen reader only label", () => {
    const copyrightLabel = screen.getByText(FIXTURE_SHARED.credits.copyright);

    expect(copyrightLabel).toBeInTheDocument();
    expect(copyrightLabel).toHaveClass("sr-only");
  });

  it("renders the current date, app name and created by link", () => {
    const currentDate = new Date().getFullYear();

    const date = screen.getByText(currentDate.toString());
    const appName = screen.getByText(FIXTURE_SHARED.credits.appName);

    const madeBy = screen.getByText(FIXTURE_SHARED.credits.madeBy);
    const createdByLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.credits.createdBy,
    });

    expect(date).toBeVisible();
    expect(appName).toBeVisible();
    expect(madeBy).toBeVisible();
    expect(createdByLink).toBeVisible();
    expect(createdByLink).toHaveAttribute(
      "href",
      FIXTURE_SHARED.credits.gitHubLink,
    );
  });
});
