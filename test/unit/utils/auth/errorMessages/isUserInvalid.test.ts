import { describe, expect, it } from "vitest";
import { isUserInvalid } from "@/features/auth/components/utils/errorMessages.utils";
import { FirebaseError } from "firebase/app";
import { FIXTURE_ERROR_CODES } from "../../../../fixtures/groceryListManager.fixtures";

const firebaseErrors = FIXTURE_ERROR_CODES.firebase;

/**
 * Unit test for the function: isUserInvalid
 */
describe("isUserInvalid function", () => {
  it("returns false if it doesn't receive a `auth/invalid-credential' firebase error", () => {
    expect(isUserInvalid(new Error("Non Firebase error"))).toBe(false);
    expect(
      isUserInvalid(new FirebaseError(firebaseErrors.invalidEmail, "")),
    ).toBe(false);
  });

  it("returns true if receives a `auth/invalid-credential' firebase error", () => {
    expect(
      isUserInvalid(new FirebaseError(firebaseErrors.invalidCredential, "")),
    ).toBe(true);
  });
});
