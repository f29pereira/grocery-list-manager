import { describe, expect, vi, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithForm } from "../../../../../../../test/helpers/renderWithForm";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_AUTH } from "../../../../../../../test/fixtures/groceryListManager.fixtures";
import PasswordField from "./PasswordField";

const password = FIXTURE_AUTH.shared.fields.passwordField;
const mockValidation = vi.fn();

/**
 * Unit test for component: PasswordField
 */
describe("PasswordField component", () => {
  it("renders a password input field with an associated label", () => {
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

    expect(input).toBeVisible();
    expect(input).toHaveAttribute("type", "password");
    expect(input).toHaveAttribute("autoComplete", "new-password");
  });
});
