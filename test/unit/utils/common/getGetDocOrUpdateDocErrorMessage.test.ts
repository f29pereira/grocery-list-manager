import { describe, expect, it } from "vitest";
import { getGetDocOrUpdateDocErrorMessage } from "@/utils/common.utils";
import i18n from "@/lib/i18n/i18nForTests";
import { FirebaseError } from "firebase/app";
import {
  FIXTURE_ERROR_CODES,
  FIXTURE_ERROR_MESSAGES,
} from "../../../fixtures/groceryListManager.fixtures";

/**
 * Unit test for the function: getGetDocOrUpdateDocErrorMessage
 */
describe("getGetDocOrUpdateDocErrorMessage function", () => {
  const firebaseNotFoundError = new FirebaseError(
    FIXTURE_ERROR_CODES.firestore.notFound,
    "",
  );

  describe("For the 'not-found' firestore error", () => {
    it("returns an error message when getting a document that doesn't exist", () => {
      expect(
        getGetDocOrUpdateDocErrorMessage(
          i18n.t,
          firebaseNotFoundError,
          "getDoc",
        ),
      ).toBe(FIXTURE_ERROR_MESSAGES.firestore.getDoc);
    });

    it("returns an error message when saving changes on a document that doesn't exist", () => {
      expect(
        getGetDocOrUpdateDocErrorMessage(
          i18n.t,
          firebaseNotFoundError,
          "updateDoc",
        ),
      ).toBe(FIXTURE_ERROR_MESSAGES.firestore.updateDoc);
    });
  });
});
