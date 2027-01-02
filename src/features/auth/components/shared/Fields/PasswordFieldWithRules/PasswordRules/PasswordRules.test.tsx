import { describe, expect, it, vi } from "vitest";
import { screen, render } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_AUTH } from "../../../../../../../../test/fixtures/groceryListManager.fixtures";
import { getPasswordRulesWithValidation } from "./PasswordRules.utils";
import PasswordRules from "./PasswordRules";

const rulesList = FIXTURE_AUTH.shared.fields.passwordField.passwordRules.list;
const ruleValidation =
  FIXTURE_AUTH.shared.fields.passwordField.passwordRules.validation;

/**
 * Returns the PasswordRules.utils module or the getPasswordRulesNoValidation function mock
 */
vi.mock("./PasswordRules.utils", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("./PasswordRules.utils")>();

  return {
    ...original,
    getPasswordRulesWithValidation: vi.fn(),
  };
});

/**
 * Renders the PasswordRules component with the I18next provider
 * @param password
 */
const renderPasswordRules = (password: string) => {
  return render(
    <I18nextProvider i18n={i18n}>
      <PasswordRules password={password} />
    </I18nextProvider>,
  );
};

/**
 * Unit test for component: PasswordRules
 */
describe("PasswordRules component", () => {
  it("renders a list of password rules", async () => {
    renderPasswordRules("");

    const lengthRule = screen.getByText(rulesList.length);
    const upperCaseRule = screen.getByText(rulesList.upperCase);
    const numericRule = screen.getByText(rulesList.numeric);
    const specialRule = screen.getByText(rulesList.special);

    expect(lengthRule).toBeVisible();
    expect(upperCaseRule).toBeVisible();
    expect(numericRule).toBeVisible();
    expect(specialRule).toBeVisible();
  });

  it("if a rule is valid it has a 'Checked' accessible text", async () => {
    vi.mocked(getPasswordRulesWithValidation).mockResolvedValue(
      Object.values(rulesList).map((description) => ({
        description: description,
        isChecked: true,
        isValid: true,
      })),
    );

    renderPasswordRules("Test@1234");

    const rulesValidation = await screen.findAllByText(ruleValidation.checked);

    expect(rulesValidation).toHaveLength(4);
    rulesValidation.forEach((ruleValidation) =>
      expect(ruleValidation).toHaveClass("sr-only"),
    );
  });

  it("if a rule is invalid it has a 'Unchecked' accessible text", () => {
    renderPasswordRules("");

    const rulesValidation = screen.getAllByText(ruleValidation.unchecked);

    expect(rulesValidation).toHaveLength(4);
    rulesValidation.forEach((ruleValidation) =>
      expect(ruleValidation).toHaveClass("sr-only"),
    );
  });
});
