import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FIXTURE_SHARED } from "../../../../../test/fixtures/groceryListManager.fixtures";
import SubmitMessage from "./SubmitMessage";

/**
 * Unit test for component: SubmitMessage
 */
describe("SubmitMessage component", () => {
  it("renders a form sucess message", () => {
    render(
      <SubmitMessage
        status="success"
        message={FIXTURE_SHARED.submitMessage.success}
      />,
    );

    const message = screen.getByText(FIXTURE_SHARED.submitMessage.success);

    expect(message).toBeVisible();
    expect(message).toHaveClass("text-green-700");
  });

  it("renders a form error message", () => {
    render(
      <SubmitMessage
        status="error"
        message={FIXTURE_SHARED.submitMessage.error}
      />,
    );

    const message = screen.getByText(FIXTURE_SHARED.submitMessage.error);

    expect(message).toBeVisible();
    expect(message).toHaveClass("text-red-700");
  });
});
