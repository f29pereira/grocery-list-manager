import { describe, expect, vi, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithForm } from "../../../../../../../test/helpers/renderWithForm";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_AUTH } from "../../../../../../../test/fixtures/groceryListManager.fixtures";
import EmailField from "./EmailField";

const mockValidation = vi.fn();

/**
 * Unit test for component: EmailField
 */
describe("EmailField component", () => {
  it("renders an email input field with an associated label", () => {
    renderWithForm(
      <I18nextProvider i18n={i18n}>
        <EmailField validation={mockValidation} />
      </I18nextProvider>,
    );

    const input = screen.getByLabelText(
      FIXTURE_AUTH.shared.fields.emailFieldLabel,
    );

    expect(input).toBeVisible();
    expect(input).toHaveAttribute("type", "email");
    expect(input).toHaveAttribute("autoComplete", "email");
  });
});
