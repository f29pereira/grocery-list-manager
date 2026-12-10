import { describe, expect, vi, it } from "vitest";
import { screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { renderWithReactRouterProvider } from "../../../../../test/helpers/reactRouterHelper";
import { FIXTURE_SHARED } from "../../../../../test/fixtures/groceryListManager.fixtures";
import { LanguageContext } from "@/contexts/LanguageContext/LanguageContext/LanguageContext";
import { ThemeContext } from "@/contexts/ThemeContext/ThemeContext/ThemeContext";
import MobileNav from "./MobileNav";

const mockSetToggle = vi.fn();
HTMLDialogElement.prototype.showModal = vi.fn(function (
  this: HTMLDialogElement,
) {
  this.open = true;
});
HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
  this.open = false;
});

/**
 * Renders the MobileNav with the I18next, LanguageContext and ThemeContext providers
 * @param isToggled is the dialog element toggled
 */
const renderMobileNav = (isToggled: boolean) => {
  return renderWithReactRouterProvider(
    <I18nextProvider i18n={i18n}>
      <LanguageContext
        value={{
          locale: "en",
          setLocale: vi.fn(),
          localesList: [],
        }}
      >
        <ThemeContext value={{ theme: "dark", setTheme: vi.fn() }}>
          <MobileNav isToggled={isToggled} setToggle={mockSetToggle} />
        </ThemeContext>
      </LanguageContext>
    </I18nextProvider>,
  );
};

/**
 * Unit test for component: MobileNav
 */
describe("MobileNav component", () => {
  it("renders an open dialog element", () => {
    renderMobileNav(true);

    expect(
      screen.getByRole("dialog", { name: FIXTURE_SHARED.nav.mobileNavDialog }),
    ).toHaveAttribute("open");
  });

  it("renders a closed dialog element", () => {
    renderMobileNav(false);

    expect(
      screen.getByRole("dialog", {
        hidden: true,
      }),
    ).not.toHaveAttribute("open");
  });
});
