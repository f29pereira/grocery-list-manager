import { describe, beforeEach, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import userEvent from "@testing-library/user-event";
import type { UserEvent } from "@testing-library/user-event";
import { FIXTURE_SHARED_UI } from "../../../../test/fixtures/groceryListManager.fixtures";
import { ThemeContext } from "@/contexts/ThemeContext/ThemeContext/ThemeContext";
import ThemeSwitcher from "./ThemeSwitcher";

const mockSetTheme = vi.fn();

/**
 * Unit test for component: ThemeSwitcher
 */
describe("ThemeSwitcher component", () => {
  let user: UserEvent;

  beforeEach(() => {
    user = userEvent.setup();

    vi.clearAllMocks();

    render(
      <I18nextProvider i18n={i18n}>
        <ThemeContext value={{ theme: "dark", setTheme: mockSetTheme }}>
          <ThemeSwitcher />
        </ThemeContext>
      </I18nextProvider>,
    );
  });

  it("renders a screen reader only label", () => {
    const paragraph = screen.getByText(
      FIXTURE_SHARED_UI.buttons.themeSwitcher.paragraph,
    );

    expect(paragraph).toBeInTheDocument();
    expect(paragraph).toHaveClass("sr-only");
  });

  it("renders the system, light and dark theme buttons", () => {
    const systemButton = screen.getByRole("button", {
      name: FIXTURE_SHARED_UI.buttons.themeSwitcher.system,
    });

    const lightButton = screen.getByRole("button", {
      name: FIXTURE_SHARED_UI.buttons.themeSwitcher.light,
    });

    const darkButton = screen.getByRole("button", {
      name: FIXTURE_SHARED_UI.buttons.themeSwitcher.dark,
    });

    expect(systemButton).toBeVisible();
    expect(lightButton).toBeVisible();
    expect(darkButton).toBeVisible();
  });

  it.each([
    ["system", FIXTURE_SHARED_UI.buttons.themeSwitcher.system],
    ["light", FIXTURE_SHARED_UI.buttons.themeSwitcher.light],
    ["dark", FIXTURE_SHARED_UI.buttons.themeSwitcher.dark],
  ])(
    "calls the setTheme state setter function with '%s' when %s button is clicked",
    async (theme, buttonLabel) => {
      const button = screen.getByRole("button", {
        name: buttonLabel,
      });

      await user.click(button);

      expect(mockSetTheme).toHaveBeenCalledTimes(1);
      expect(mockSetTheme).toHaveBeenCalledWith(theme);
    },
  );

  it("displays a different background and icon colors for the currently selected theme button", async () => {
    const darkButton = screen.getByRole("button", {
      name: FIXTURE_SHARED_UI.buttons.themeSwitcher.dark,
    });

    expect(darkButton).toHaveClass("text-brand bg-slate-100");
  });
});
