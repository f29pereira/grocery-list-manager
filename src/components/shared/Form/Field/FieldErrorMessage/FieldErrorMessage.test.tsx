import { describe, beforeEach, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FIXTURE_SHARED } from "../../../../../../test/fixtures/groceryListManager.fixtures";
import FieldErrorMessage from "./FieldErrorMessage";

/**
 * Unit test for component: FieldErrorMessage
 */
describe("FieldErrorMessage component", () => {
  beforeEach(() => {
    render(
      <FieldErrorMessage
        errorId={FIXTURE_SHARED.fieldErrorMessage.id}
        errorMessage={FIXTURE_SHARED.fieldErrorMessage.message}
      />,
    );
  });

  it("renders an error message", () => {
    const errorMessage = screen.getByText(
      FIXTURE_SHARED.fieldErrorMessage.message,
    );

    expect(errorMessage).toBeVisible();
    expect(errorMessage).toHaveAttribute(
      "id",
      FIXTURE_SHARED.fieldErrorMessage.id,
    );
  });

  it("styles the rendered message as an error", () => {
    const errorMessage = screen.getByText(
      FIXTURE_SHARED.fieldErrorMessage.message,
    );

    expect(errorMessage).toHaveClass("text-input-error");
  });
});
