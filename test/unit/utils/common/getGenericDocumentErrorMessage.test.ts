import { describe, expect, it } from "vitest";
import { getGenericDocumentErrorMessage } from "@/utils/common.utils";
import i18n from "@/lib/i18n/i18nForTests";
import { FirebaseError } from "firebase/app";
import {
  FIXTURE_ERROR_CODES,
  FIXTURE_ERROR_MESSAGES,
} from "../../../fixtures/groceryListManager.fixtures";

/**
 * Unit test for the function: getGenericDocumentErrorMessage
 */
describe("getGenericDocumentErrorMessage function", () => {
  it("returns an error message for the 'unauthenticated' firestore error", () => {
    expect(
      getGenericDocumentErrorMessage(
        i18n.t,
        new FirebaseError(FIXTURE_ERROR_CODES.firestore.unauthenticated, ""),
      ),
    ).toBe(FIXTURE_ERROR_MESSAGES.firebase.userToken);
  });

  it("returns an error message for the 'permission-denied' firestore error", () => {
    expect(
      getGenericDocumentErrorMessage(
        i18n.t,
        new FirebaseError(FIXTURE_ERROR_CODES.firestore.permissionDenied, ""),
      ),
    ).toBe(FIXTURE_ERROR_MESSAGES.firestore.permissionDenied);
  });

  it("returns an error message for the 'unavailable' firestore error", () => {
    expect(
      getGenericDocumentErrorMessage(
        i18n.t,
        new FirebaseError(FIXTURE_ERROR_CODES.firestore.unavailable, ""),
      ),
    ).toBe(FIXTURE_ERROR_MESSAGES.firebase.networkRequestFailed);
  });

  it("returns a generic error message for any other errors", () => {
    expect(
      getGenericDocumentErrorMessage(i18n.t, new Error("Non Firebase error")),
    ).toBe(FIXTURE_ERROR_MESSAGES.generic);
  });
});
