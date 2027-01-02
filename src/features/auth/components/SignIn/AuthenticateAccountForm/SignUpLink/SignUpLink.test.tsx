import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { renderWithReactRouterProvider } from "../../../../../../../test/helpers/reactRouterHelper";
import { FIXTURE_AUTH } from "../../../../../../../test/fixtures/groceryListManager.fixtures";
import SignUpLink from "./SignUpLink";

const signUp = FIXTURE_AUTH.signUp.signUpLink;

/**
 * Unit test for component: SignUpLink
 */
describe("SignUpLink component", () => {
  it("renders a message and a link that redirects the user to the sign up page", () => {
    renderWithReactRouterProvider(
      <I18nextProvider i18n={i18n}>
        <SignUpLink />
      </I18nextProvider>,
    );

    const message = screen.getByText(signUp.message);
    const link = screen.getByRole("link", { name: signUp.name });

    expect(message).toBeVisible();
    expect(link).toHaveAttribute("href", signUp.link);
  });
});
