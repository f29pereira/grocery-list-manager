import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import userEvent from "@testing-library/user-event";
import { renderWithReactRouterProvider } from "../../../../../helpers/reactRouterHelper";
import { FIXTURE_SHARED } from "../../../../../fixtures/groceryListManager.fixtures";
import { LanguageContext } from "@/contexts/LanguageContext/LanguageContext/LanguageContext";
import { ThemeContext } from "@/contexts/ThemeContext/ThemeContext/ThemeContext";
import MobileNavToggle from "@/components/shared/Nav/MobileNav/MobileNavToggle/MobileNavToggle";

const nav = FIXTURE_SHARED.nav;
HTMLDialogElement.prototype.showModal = vi.fn(function (
  this: HTMLDialogElement,
) {
  this.open = true;
});
HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
  this.open = false;
});

/**
 * Integration test for component: MobileNavToggle
 */
describe("MobileNavToggle component", () => {
  it("allows to toggle the mobile navigation dialog", async () => {
    renderWithReactRouterProvider(
      <I18nextProvider i18n={i18n}>
        <LanguageContext
          value={{
            locale: "en",
            setLocale: vi.fn(),
            localesList: [],
          }}
        >
          <ThemeContext value={{ theme: "dark", setTheme: vi.fn() }}>
            <MobileNavToggle />
          </ThemeContext>
        </LanguageContext>
      </I18nextProvider>,
    );

    expect(
      screen.getByRole("dialog", {
        hidden: true,
      }),
    ).not.toHaveAttribute("open");

    const navToggleBtn = screen.getByRole("button", { name: nav.mobileNavBtn });

    await userEvent.click(navToggleBtn);

    expect(
      screen.getByRole("dialog", { name: FIXTURE_SHARED.nav.mobileNavDialog }),
    ).toHaveAttribute("open");
  });
});
