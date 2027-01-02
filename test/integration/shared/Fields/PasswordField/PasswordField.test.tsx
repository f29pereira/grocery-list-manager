import { describe, expect, vi, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithForm } from "../../../../helpers/renderWithForm";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import userEvent from "@testing-library/user-event";
import { FIXTURE_AUTH } from "../../../../fixtures/groceryListManager.fixtures";
import PasswordField from "@/features/auth/components/shared/Fields/PasswordField/PasswordField";

const password = FIXTURE_AUTH.shared.fields.passwordField;
const mockValidation = vi.fn();

/**
 * Integration test for component: PasswordField
 */
describe("PasswordField component", () => {
  it("toggles the password visibility", async () => {
    renderWithForm(
      <I18nextProvider i18n={i18n}>
        <PasswordField
          label={password.label}
          autoComplete="new-password"
          registerName="password"
          validation={mockValidation}
        />
      </I18nextProvider>,
    );

    const input = screen.getByLabelText(password.label);

    // Hidden password (default behaviour)
    expect(input).toHaveAttribute("type", "password");

    // Show password
    const toggleBtnShow = screen.getByLabelText(password.toggleBtn.showLabel);

    await userEvent.click(toggleBtnShow);
    expect(input).toHaveAttribute("type", "text");

    // Hide password
    const toggleBtnDontShow = screen.getByLabelText(
      password.toggleBtn.dontShowLabel,
    );
    await userEvent.click(toggleBtnDontShow);
    expect(input).toHaveAttribute("type", "password");
  });
});
