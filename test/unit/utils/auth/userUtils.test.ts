import { describe, expect, it } from "vitest";
import { getUserFullName } from "@/features/auth/components/utils/user.utils";
import { FIXTURE_USER_DETAILS } from "../../../fixtures/groceryListManager.fixtures";

/**
 * Unit test for the function: getUserFullName
 */
describe("getUserFullName function", () => {
  it("returns the user's full name", () => {
    const userFullName = `${FIXTURE_USER_DETAILS.firstName} ${FIXTURE_USER_DETAILS.lastName}`;

    expect(getUserFullName(FIXTURE_USER_DETAILS)).toBe(userFullName);
  });
});
