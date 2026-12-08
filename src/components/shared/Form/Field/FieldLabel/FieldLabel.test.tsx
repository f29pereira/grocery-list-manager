import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FIXTURE_SHARED } from "../../../../../../test/fixtures/groceryListManager.fixtures";
import FieldLabel from "./FieldLabel";

/**
 * Unit test for component: FieldLabel
 */
describe("FieldLabel component", () => {
  it("renders a label to be associated to an input field", () => {
    render(
      <FieldLabel
        inputId={FIXTURE_SHARED.fieldLabel.inputId}
        labelText={FIXTURE_SHARED.fieldLabel.labelText}
      />,
    );

    const label = screen.getByText(FIXTURE_SHARED.fieldLabel.labelText);

    expect(label).toBeVisible();
    expect(label).toHaveAttribute("for", FIXTURE_SHARED.fieldLabel.inputId);
  });
});
