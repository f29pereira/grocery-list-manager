import { describe, beforeEach, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import {
  FIXTURE_PAGE_NOT_FOUND,
  FIXTURE_SHARED_UI,
} from "../../../../test/fixtures/groceryListManager.fixtures";
import { renderWithReactRouterProvider } from "../../../../test/helpers/reactRouterHelper";
import PageNotFound from "./PageNotFound";

/**
 * Unit test for component: PageNotFound
 */
describe("PageNotFound component", () => {
  beforeEach(() => {
    renderWithReactRouterProvider(
      <I18nextProvider i18n={i18n}>
        <PageNotFound />
      </I18nextProvider>,
    );
  });

  it("renders a main title, secondary title (with error code and message), description and go back button", () => {
    const mainTitle = screen.getByRole("heading", {
      level: 1,
      name: FIXTURE_PAGE_NOT_FOUND.title,
    });

    const secondaryTitle = screen.getByRole("heading", {
      level: 2,
    });

    const errorMessage = screen.getByText(
      FIXTURE_PAGE_NOT_FOUND.errorDescription,
    );

    const goBackBtn = screen.getByRole("button", {
      name: FIXTURE_SHARED_UI.buttons.goBack,
    });

    expect(mainTitle).toBeVisible();
    expect(secondaryTitle).toBeVisible();
    expect(secondaryTitle).toHaveTextContent(FIXTURE_PAGE_NOT_FOUND.error);
    expect(secondaryTitle).toHaveTextContent(FIXTURE_PAGE_NOT_FOUND.errorCode);
    expect(secondaryTitle).toHaveTextContent(
      FIXTURE_PAGE_NOT_FOUND.errorDescription,
    );
    expect(errorMessage).toBeVisible();
    expect(goBackBtn).toBeVisible();
  });
});
