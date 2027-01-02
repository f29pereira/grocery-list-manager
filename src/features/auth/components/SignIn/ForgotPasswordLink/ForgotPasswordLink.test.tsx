import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { renderWithReactRouterProvider } from "../../../../../../test/helpers/reactRouterHelper";
import { FIXTURE_AUTH } from "../../../../../../test/fixtures/groceryListManager.fixtures";
import ForgotPasswordLink from "./ForgotPasswordLink";

const forgotPassword = FIXTURE_AUTH.signIn.forgotPasswordLink;

/**
 * Unit test for component: ForgotPasswordLink
 */
describe("ForgotPasswordLink component", () => {
  it("renders a link that redirects the user to the password reset page", () => {
    renderWithReactRouterProvider(
      <I18nextProvider i18n={i18n}>
        <ForgotPasswordLink />
      </I18nextProvider>,
    );

    expect(
      screen.getByRole("link", { name: forgotPassword.name }),
    ).toHaveAttribute("href", forgotPassword.link);
  });
});
