import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FIXTURE_SHARED_UI } from "../../../../../test/fixtures/groceryListManager.fixtures";
import PillButton from "./PillButton";

const mockHandleClick = vi.fn();

/**
 * Unit test for component: PillButton
 */
describe("PillButton component", () => {
  it("renders a button with children content", () => {
    render(<PillButton>{FIXTURE_SHARED_UI.buttons.pillButton}</PillButton>);

    const pillButton = screen.getByRole("button", {
      name: FIXTURE_SHARED_UI.buttons.pillButton,
    });

    expect(pillButton).toBeVisible();
  });

  describe("Optional props", () => {
    it("for the styles prop, applies the provided styles", () => {
      render(
        <PillButton styles="bg-green-600">
          {FIXTURE_SHARED_UI.buttons.pillButton}
        </PillButton>,
      );

      expect(screen.getByRole("button")).toHaveClass("bg-green-600");
    });

    describe("for the type prop", () => {
      it("defaults to submit if it isn't provided", () => {
        render(<PillButton>{FIXTURE_SHARED_UI.buttons.pillButton}</PillButton>);

        expect(screen.getByRole("button")).toHaveAttribute("type", "button");
      });

      it("uses the provided value", () => {
        render(
          <PillButton type="submit">
            {FIXTURE_SHARED_UI.buttons.pillButton}
          </PillButton>,
        );

        expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
      });
    });

    it("for the handleClick prop, calls the handleClick function when clicked", async () => {
      render(
        <PillButton type="submit" handleClick={mockHandleClick}>
          {FIXTURE_SHARED_UI.buttons.pillButton}
        </PillButton>,
      );

      await userEvent.click(screen.getByRole("button"));

      expect(mockHandleClick).toHaveBeenCalledTimes(1);
    });

    it("for the ariaLabel prop, applies the provided label", async () => {
      const buttonLabel = `${FIXTURE_SHARED_UI.buttons.pillButton} Label`;

      render(
        <PillButton ariaLabel={buttonLabel}>
          {FIXTURE_SHARED_UI.buttons.pillButton}
        </PillButton>,
      );

      const pillButton = screen.getByRole("button", {
        name: buttonLabel,
      });

      expect(pillButton).toBeVisible();
    });

    it("for the isDisabled prop, applies the provided boolean value", async () => {
      render(
        <PillButton isDisabled={true}>
          {FIXTURE_SHARED_UI.buttons.pillButton}
        </PillButton>,
      );

      const pillButton = screen.getByRole("button", {
        name: FIXTURE_SHARED_UI.buttons.pillButton,
      });

      expect(pillButton).toBeDisabled();
    });
  });
});
