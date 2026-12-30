import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_AUTH } from "../../../../../../test/fixtures/groceryListManager.fixtures";
import LoadingUser from "./LoadingUser";

/**
 * Unit test for component: LoadingUser
 */
describe("LoadingUser component", () => {
  it("renders a loading user account message", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <LoadingUser />
      </I18nextProvider>,
    );

    const loadingMessage = screen.getByText(FIXTURE_AUTH.shared.loadingUser);
    expect(loadingMessage).toBeVisible();
  });
});
