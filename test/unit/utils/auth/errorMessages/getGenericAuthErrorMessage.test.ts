import { describe, expect, it } from "vitest";
import { getGenericAuthErrorMessage } from "@/features/auth/components/utils/errorMessages.utils";
import i18n from "@/lib/i18n/i18nForTests";
import {
  FIXTURE_ERROR_CODES,
  FIXTURE_ERROR_MESSAGES,
} from "../../../../fixtures/groceryListManager.fixtures";

const fireBaseErrors = FIXTURE_ERROR_CODES.firebase;
const customErrorMessage = FIXTURE_ERROR_MESSAGES.firebase;

/**
 * Unit test for the function: getGenericAuthErrorMessage
 */
describe("getGenericAuthErrorMessage function", () => {
  it("returns undefined if the given error code doesn't match the 'auth/network-request-failed' or 'auth/too-many-requests' Firebase errors", () => {
    expect(getGenericAuthErrorMessage(i18n.t, "")).toBe(undefined);
  });

  it("returns an error message for the 'auth/network-request-failed' Firebase error code", () => {
    expect(
      getGenericAuthErrorMessage(i18n.t, fireBaseErrors.networkRequestFailed),
    ).toBe(customErrorMessage.networkRequestFailed);
  });

  it("returns an error message for the 'auth/too-many-requests' Firebase error code", () => {
    expect(
      getGenericAuthErrorMessage(i18n.t, fireBaseErrors.tooManyRequests),
    ).toBe(customErrorMessage.tooManyRequests);
  });
});
