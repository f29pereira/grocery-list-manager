import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { renderWithReactRouterProvider } from "../../../../../test/helpers/reactRouterHelper";
import { FIXTURE_SHARED } from "../../../../../test/fixtures/groceryListManager.fixtures";
import LogoHomeLink from "./LogoHomeLink";

/**
 * Unit test for component: LogoHomeLink
 */
describe("LogoHomeLink component", () => {
  it("renders the app name as a link to the home page", () => {
    renderWithReactRouterProvider(
      <I18nextProvider i18n={i18n}>
        <LogoHomeLink />
      </I18nextProvider>,
    );

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      FIXTURE_SHARED.logoLink.link,
    );
  });
});
