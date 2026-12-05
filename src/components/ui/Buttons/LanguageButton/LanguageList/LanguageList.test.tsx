import { describe, expect, it, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { UserEvent } from "@testing-library/user-event";
import { LanguageContext } from "@/contexts/LanguageContext/LanguageContext/LanguageContext";
import LanguageList from "./LanguageList";
import { FIXTURE_SHARED_UI } from "../../../../../../test/fixtures/groceryListManager.fixtures";

const mockSetLocale = vi.fn();
const mockClose = vi.fn();
const localesList =
  FIXTURE_SHARED_UI.buttons.languageButton.languageList.supportedLanguages;

/**
 * Unit test for component: LanguageList
 */
describe("LanguageList component", () => {
  let user: UserEvent;

  describe("When the selected locale is EN", () => {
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
          <LanguageList close={mockClose} />
        </LanguageContext>,
      );
    });

    it("renders the PT locale button if the current selected locale is EN", () => {
      const ptButton = screen.getByRole("button", {
        name: FIXTURE_SHARED_UI.buttons.languageButton.languageList.utils
          .languageName.pt,
      });

      expect(ptButton).toBeVisible();
    });

    it("calls the close function when clicking the locale button", async () => {
      const ptButton = screen.getByRole("button", {
        name: FIXTURE_SHARED_UI.buttons.languageButton.languageList.utils
          .languageName.pt,
      });

      await user.click(ptButton);

      expect(mockClose).toHaveBeenCalledTimes(1);
    });
  });

  it("When the selected locale is PT renders the EN locale button", () => {
    render(
      <LanguageContext
        value={{
          locale: "pt",
          setLocale: mockSetLocale,
          localesList: localesList,
        }}
      >
        <LanguageList close={mockClose} />
      </LanguageContext>,
    );

    const enButton = screen.getByRole("button", {
      name: FIXTURE_SHARED_UI.buttons.languageButton.languageList.utils
        .languageName.en,
    });

    expect(enButton).toBeVisible();
  });
});
