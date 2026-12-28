import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithForm } from "../../../../../../../../../../../test/helpers/renderWithForm";
import { FIXTURE_AUTH } from "../../../../../../../../../../../test/fixtures/groceryListManager.fixtures";
import ColorInput from "./ColorInput";

const colorInput = FIXTURE_AUTH.shared.fields.avatar.initialsAvatar.colorInput;

/**
 * Unit test for component: ColorInput
 */
describe("ColorInput component", () => {
  it("renders a radio button", async () => {
    renderWithForm(<ColorInput value="red" />);

    const srOnlyLabel = screen.getByText(colorInput);
    const radioBtn = screen.getByLabelText(colorInput);

    expect(srOnlyLabel).toBeInTheDocument();
    expect(srOnlyLabel).toHaveClass("sr-only");
    expect(radioBtn).toBeInTheDocument();
    expect(radioBtn).toHaveClass("sr-only");
  });
});
