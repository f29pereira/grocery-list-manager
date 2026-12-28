import { describe, expect, it, vi } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_AUTH } from "../../../../../../../../../../test/fixtures/groceryListManager.fixtures";
import ChangeColorButton from "./ChangeColorButton";

const mockHandleClick = vi.fn();

/**
 * Unit test for component: ChangeColorButton
 */
describe("ChangeColorButton component", () => {
  it("renders a button and calls the handleOnClick function when clicked", async () => {
    render(
      <I18nextProvider i18n={i18n}>
        <ChangeColorButton handleClick={mockHandleClick} isToggled={false} />
      </I18nextProvider>,
    );

    const btn = screen.getByRole("button", {
      name: FIXTURE_AUTH.shared.fields.avatar.initialsAvatar.changeColorButton,
    });

    await userEvent.click(btn);
    expect(mockHandleClick).toHaveBeenCalledTimes(1);
  });

  describe("styles the button if:", () => {
    it("the button isn't toggled", () => {
      render(
        <I18nextProvider i18n={i18n}>
          <ChangeColorButton handleClick={mockHandleClick} isToggled={false} />
        </I18nextProvider>,
      );

      const btn = screen.getByRole("button", {
        name: FIXTURE_AUTH.shared.fields.avatar.initialsAvatar
          .changeColorButton,
      });

      expect(btn).toHaveClass("bg-white dark:bg-slate-950");
    });

    it("the button is toggled", () => {
      render(
        <I18nextProvider i18n={i18n}>
          <ChangeColorButton handleClick={mockHandleClick} isToggled={true} />
        </I18nextProvider>,
      );

      const btn = screen.getByRole("button", {
        name: FIXTURE_AUTH.shared.fields.avatar.initialsAvatar
          .changeColorButton,
      });

      expect(btn).toHaveClass("bg-slate-200 dark:bg-slate-800");
    });
  });
});
