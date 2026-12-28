import { describe, expect, it, vi } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_AUTH } from "../../../../../../../../../../../test/fixtures/groceryListManager.fixtures";
import DeleteAvatarButton from "./DeleteAvatarButton";

const mockHandleClick = vi.fn();

/**
 * Unit test for component: DeleteAvatarButton
 */
describe("DeleteAvatarButton component", () => {
  it("renders a button and calls the handleOnClick function when clicked", async () => {
    render(
      <I18nextProvider i18n={i18n}>
        <DeleteAvatarButton handleClick={mockHandleClick} />
      </I18nextProvider>,
    );

    const btn = screen.getByRole("button", {
      name: FIXTURE_AUTH.shared.fields.avatar.deleteButton,
    });

    await userEvent.click(btn);
    expect(mockHandleClick).toHaveBeenCalledTimes(1);
  });
});
