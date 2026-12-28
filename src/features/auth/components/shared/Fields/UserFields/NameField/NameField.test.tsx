import { describe, expect, vi, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithForm } from "../../../../../../../../test/helpers/renderWithForm";
import { FIXTURE_AUTH } from "../../../../../../../../test/fixtures/groceryListManager.fixtures";
import NameField from "./NameField";

const field = FIXTURE_AUTH.shared.fields.nameFields.firstName;
const mockValidation = vi.fn();

/**
 * Unit test for component: NameField
 */
describe("NameField component", () => {
  it("renders a label and text input", () => {
    renderWithForm(
      <NameField
        inputId={field.inputId}
        labelText={field.label}
        autoComplete="given-name"
        registerName="firstName"
        validation={mockValidation}
      />,
    );

    const label = screen.getByText(field.label);
    const input = screen.getByLabelText(field.label);

    expect(label).toBeVisible();
    expect(input).toBeVisible();
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveAttribute("autoComplete", "given-name");
  });
});
