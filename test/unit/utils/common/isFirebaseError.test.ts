import { describe, expect, it } from "vitest";
import { isFirebaseError } from "@/utils/common.utils";
import { FirebaseError } from "firebase/app";
import { FIXTURE_ERROR_CODES } from "../../../fixtures/groceryListManager.fixtures";

/**
 * Unit test for the function: isFirebaseError
 */
describe("isFirebaseError function", () => {
  it("returns false if receives a non firebase error", () => {
    expect(isFirebaseError(new Error("Non Firebase error"))).toBe(false);
  });

  it("returns true if receives a firebase error", () => {
    expect(
      isFirebaseError(
        new FirebaseError(FIXTURE_ERROR_CODES.firebase.invalidEmail, ""),
      ),
    ).toBe(true);
  });
});
