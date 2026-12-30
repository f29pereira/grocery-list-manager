import { describe, expect, it } from "vitest";
import { screen, render } from "@testing-library/react";
import InitialsAvatar from "./InitialsAvatar";

/**
 * Unit test for component: InitialsAvatar
 */
describe("InitialsAvatar component", () => {
  it("renders the user's initials", () => {
    const firstNameInitial = "J";
    const lastNameInitial = "D";

    render(
      <InitialsAvatar
        firstNameInitial={firstNameInitial}
        lastNameInitial={lastNameInitial}
      />,
    );

    const firstInitial = screen.getByText(firstNameInitial);
    const lastInitial = screen.getByText(lastNameInitial);

    expect(firstInitial).toBeVisible();
    expect(lastInitial).toBeVisible();
  });

  it("renders a user icon if no initials are provided", () => {
    render(<InitialsAvatar firstNameInitial="" lastNameInitial="" />);

    const icon = screen.getByTestId("user-icon");

    expect(icon).toBeVisible();
  });
});
