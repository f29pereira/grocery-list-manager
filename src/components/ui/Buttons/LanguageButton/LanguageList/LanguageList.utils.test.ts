import { describe, expect, it } from "vitest";
import { FIXTURE_SHARED_UI } from "../../../../../../test/fixtures/groceryListManager.fixtures";
import { getUppercaseLocaleCode, getLocaleName } from "./LanguageList.utils";

/**
 * Unit test for the component utils functions: LanguageList
 */
describe("LanguageList component utils functions", () => {
  describe("getUppercaseLocaleCode function returns", () => {
    it("EN for the en locale code", () => {
      expect(getUppercaseLocaleCode("en")).toBe(
        FIXTURE_SHARED_UI.buttons.languageButton.languageList.utils
          .uppercaseCode.en,
      );
    });

    it("PT for the pt locale code", () => {
      expect(getUppercaseLocaleCode("pt")).toBe(
        FIXTURE_SHARED_UI.buttons.languageButton.languageList.utils
          .uppercaseCode.pt,
      );
    });
  });

  describe("getLocaleName function returns", () => {
    it("English for the en locale code", () => {
      expect(getLocaleName("en")).toBe(
        FIXTURE_SHARED_UI.buttons.languageButton.languageList.utils.languageName
          .en,
      );
    });

    it("Português for the pt locale code", () => {
      expect(getLocaleName("pt")).toBe(
        FIXTURE_SHARED_UI.buttons.languageButton.languageList.utils.languageName
          .pt,
      );
    });
  });
});
