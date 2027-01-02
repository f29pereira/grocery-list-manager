import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { renderWithReactRouterProvider } from "../../../../../../../../test/helpers/reactRouterHelper";
import { FIXTURE_AUTH } from "../../../../../../../../test/fixtures/groceryListManager.fixtures";
import SignInLink from "./SignInLink";

const signIn = FIXTURE_AUTH.signIn.signInLink;

/**
 * Unit test for component: SignInLink
 */
describe("SignInLink component", () => {
  it("renders a link that redirects the user to the sign in page", () => {
    renderWithReactRouterProvider(
      <I18nextProvider i18n={i18n}>
        <SignInLink />
      </I18nextProvider>,
    );

    expect(screen.getByRole("link", { name: signIn.name })).toHaveAttribute(
      "href",
      signIn.link,
    );
  });
});
