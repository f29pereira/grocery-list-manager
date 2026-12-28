import { describe, expect, vi, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { renderWithReactRouterProvider } from "../../../../../../test/helpers/reactRouterHelper";
import { FIXTURE_SHARED } from "../../../../../../test/fixtures/groceryListManager.fixtures";
import MobileLinksList from "./MobileLinksList";

const mockHandleOnClick = vi.fn();

/**
 * Unit test for component: MobileLinksList
 */
describe("MobileLinksList component", () => {
  it("renders the home link and calls the handleOnClick function when clicked", async () => {
    renderWithReactRouterProvider(
      <I18nextProvider i18n={i18n}>
        <MobileLinksList handleOnClick={mockHandleOnClick} />
      </I18nextProvider>,
    );

    const homeLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.nav.homeLink,
    });

    await userEvent.click(homeLink);
    expect(mockHandleOnClick).toHaveBeenCalledTimes(1);
  });
});
