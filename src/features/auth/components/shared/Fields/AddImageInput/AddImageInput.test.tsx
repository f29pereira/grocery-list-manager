import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithForm } from "../../../../../../../test/helpers/renderWithForm";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_AUTH } from "../../../../../../../test/fixtures/groceryListManager.fixtures";
import AddImageInput from "./AddImageInput";

const addImageInput = FIXTURE_AUTH.shared.fields.avatar.addImageInput;

/**
 * Unit test for component: AddImageInput
 */
describe("AddImageInput component", () => {
  it("renders an file input with screen reader only label", () => {
    renderWithForm(
      <I18nextProvider i18n={i18n}>
        <AddImageInput />
      </I18nextProvider>,
    );

    const srOnlyLabel = screen.getByText(addImageInput.label);
    const input = screen.getByLabelText(addImageInput.label);

    expect(srOnlyLabel).toBeInTheDocument();
    expect(srOnlyLabel).toHaveClass("sr-only");

    expect(input).toBeInTheDocument();
    expect(input).toHaveClass("sr-only");
    expect(input).toHaveAttribute("type", "file");
  });
});
