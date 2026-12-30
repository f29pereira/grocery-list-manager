import { describe, expect, it } from "vitest";
import { screen, render } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_AUTH } from "../../../../../../../../test/fixtures/groceryListManager.fixtures";
import PasswordRules from "./PasswordRules";

const rulesList = FIXTURE_AUTH.shared.fields.passwordField.passwordRules.list;
const ruleValidation =
  FIXTURE_AUTH.shared.fields.passwordField.passwordRules.validation;

/**
 * Unit test for component: PasswordRules
 */
describe("PasswordRules component", () => {
  it("renders a list of password rules", async () => {
    render(
      <I18nextProvider i18n={i18n}>
        <PasswordRules password="" />
      </I18nextProvider>,
    );

    const lengthRule = screen.getByText(rulesList.length);
    const upperCaseRule = screen.getByText(rulesList.upperCase);
    const numericRule = screen.getByText(rulesList.numeric);
    const specialRule = screen.getByText(rulesList.special);

    expect(lengthRule).toBeVisible();
    expect(upperCaseRule).toBeVisible();
    expect(numericRule).toBeVisible();
    expect(specialRule).toBeVisible();
  });

  // OR:
  it("if a rule is valid it has a 'Checked' accessible text", async () => {
    render(
      <I18nextProvider i18n={i18n}>
        <PasswordRules password="Test@1234" />
      </I18nextProvider>,
    );

    screen.debug();

    const rulesValidation = await screen.findAllByText(ruleValidation.checked);

    expect(rulesValidation).toHaveLength(4);
    rulesValidation.forEach((ruleValidation) =>
      expect(ruleValidation).toHaveClass("sr-only"),
    );
  });

  it("if a rule is invalid it has a 'Unchecked' accessible text", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <PasswordRules password="" />
      </I18nextProvider>,
    );

    const rulesValidation = screen.getAllByText(ruleValidation.unchecked);

    expect(rulesValidation).toHaveLength(4);
    rulesValidation.forEach((ruleValidation) =>
      expect(ruleValidation).toHaveClass("sr-only"),
    );
  });
});
