import { describe, beforeEach, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import userEvent from "@testing-library/user-event";
import type { UserEvent } from "@testing-library/user-event";
import { FIXTURE_SHARED_UI } from "../../../../../test/fixtures/groceryListManager.fixtures";
import { LanguageContext } from "@/contexts/LanguageContext/LanguageContext/LanguageContext";
import LanguageButton from "./LanguageButton";

const mockSetLocale = vi.fn();
const localesList =
  FIXTURE_SHARED_UI.buttons.languageButton.languageList.supportedLanguages;

const btnFixture = FIXTURE_SHARED_UI.buttons.languageButton;
const btnLabel = `${btnFixture.label} ${btnFixture.languageList.utils.languageName.en}`;

/**
 * Unit test for component: LanguageButton
 */
describe("LanguageButton component", () => {
  let user: UserEvent;

  beforeEach(() => {
    user = userEvent.setup();

    render(
      <LanguageContext
        value={{
          locale: "en",
          setLocale: mockSetLocale,
          localesList: localesList,
        }}
      >
        <I18nextProvider i18n={i18n}>
          <LanguageButton />
        </I18nextProvider>
      </LanguageContext>,
    );
  });

  it("renders a language button with the current selected locale", () => {
    const languageButton = screen.getByRole("button", {
      name: btnLabel,
    });

    expect(languageButton).toBeVisible();
  });

  it("toggles the languages list when clicked", async () => {
    const languageButton = screen.getByRole("button", {
      name: btnLabel,
    });

    expect(languageButton).toHaveAttribute("aria-expanded", "false");

    await user.click(languageButton);

    expect(languageButton).toHaveAttribute("aria-expanded", "true");
  });
});
