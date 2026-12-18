import { describe, expect, it } from "vitest";
import { getGenericSignInAuthErrorMessage } from "@/features/auth/components/utils/errorMessages.utils";
import i18n from "@/lib/i18n/i18nForTests";
import {
  FIXTURE_ERROR_CODES,
  FIXTURE_ERROR_MESSAGES,
} from "../../../../fixtures/groceryListManager.fixtures";

const fireBaseErrors = FIXTURE_ERROR_CODES.firebase;
const customErrorMessage = FIXTURE_ERROR_MESSAGES.firebase;

/**
 * Unit test for the function: getGenericSignInAuthErrorMessage
 */
describe("getGenericSignInAuthErrorMessage function", () => {
  it("returns undefined if the given error code doesn't match the 'auth/invalid-user-token' or 'auth/user-token-expired' Firebase errors", () => {
    expect(getGenericSignInAuthErrorMessage(i18n.t, "")).toBe(undefined);
  });

  it("returns an error message for the 'auth/invalid-user-token' or 'auth/user-token-expired' Firebase error codes", () => {
    expect(
      getGenericSignInAuthErrorMessage(i18n.t, fireBaseErrors.invalidUserToken),
    ).toBe(customErrorMessage.userToken);
    expect(
      getGenericSignInAuthErrorMessage(i18n.t, fireBaseErrors.userTokenExpired),
    ).toBe(customErrorMessage.userToken);
  });
});
