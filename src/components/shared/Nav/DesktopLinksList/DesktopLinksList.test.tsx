import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { renderWithReactRouterProvider } from "../../../../../test/helpers/reactRouterHelper";
import { FIXTURE_SHARED } from "../../../../../test/fixtures/groceryListManager.fixtures";
import DesktopLinksList from "./DesktopLinksList";

/**
 * Unit test for component: DesktopLinksList
 */
describe("DesktopLinksList component", () => {
  it("renders the home link", () => {
    renderWithReactRouterProvider(
      <I18nextProvider i18n={i18n}>
        <DesktopLinksList />
      </I18nextProvider>,
    );

    expect(
      screen.getByRole("link", {
        name: FIXTURE_SHARED.nav.homeLink,
      }),
    ).toBeVisible();
  });
});
