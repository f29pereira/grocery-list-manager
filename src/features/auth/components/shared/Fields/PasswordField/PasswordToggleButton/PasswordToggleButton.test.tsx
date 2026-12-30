import { describe, expect, it, vi } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_AUTH } from "../../../../../../../../test/fixtures/groceryListManager.fixtures";
import PasswordToggleButton from "./PasswordToggleButton";

const toggleButton = FIXTURE_AUTH.shared.fields.passwordField.toggleBtn;
const mockToggle = vi.fn();

/**
 * Unit test for component: PasswordToggleButton
 */
describe("PasswordToggleButton component", () => {
  describe("renders a button with the accessible name:", () => {
    it("'Show password' if the button is toggled", () => {
      render(
        <I18nextProvider i18n={i18n}>
          <PasswordToggleButton isToggled={true} toggle={mockToggle} />
        </I18nextProvider>,
      );

      const btn = screen.getByRole("button", {
        name: toggleButton.dontShowLabel,
      });

      expect(btn).toBeVisible();
    });

    it("'Hide password' if the button is untoggled", () => {
      render(
        <I18nextProvider i18n={i18n}>
          <PasswordToggleButton isToggled={false} toggle={mockToggle} />
        </I18nextProvider>,
      );

      const btn = screen.getByRole("button", {
        name: toggleButton.showLabel,
      });

      expect(btn).toBeVisible();
    });
  });

  it("Calls the toggle function when the button is clicked", async () => {
    render(
      <I18nextProvider i18n={i18n}>
        <PasswordToggleButton isToggled={false} toggle={mockToggle} />
      </I18nextProvider>,
    );

    const btn = screen.getByRole("button", {
      name: toggleButton.showLabel,
    });

    await userEvent.click(btn);
    expect(mockToggle).toHaveBeenCalledTimes(1);
  });
});
