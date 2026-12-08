import { describe, beforeEach, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_SHARED } from "../../../../../test/fixtures/groceryListManager.fixtures";
import FooterNav from "./FooterNav";

/**
 * Unit test for component: FooterNav
 */
describe("FooterNav component", () => {
  beforeEach(() => {
    render(
      <I18nextProvider i18n={i18n}>
        <FooterNav />
      </I18nextProvider>,
    );
  });

  it("renders the company, legal and support links", () => {
    // company title and links
    const companyTitle = screen.getByRole("heading", {
      level: 3,
      name: FIXTURE_SHARED.footer.nav.company.title,
    });
    const aboutLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.footer.nav.company.aboutLink,
    });

    // legal title and links
    const legalTitle = screen.getByRole("heading", {
      level: 3,
      name: FIXTURE_SHARED.footer.nav.legal.title,
    });
    const privacyPolicyLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.footer.nav.legal.privacyPolicyLink,
    });
    const termsOfServiceLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.footer.nav.legal.termsOfServiceLink,
    });

    // support title and links
    const supportTitle = screen.getByRole("heading", {
      level: 3,
      name: FIXTURE_SHARED.footer.nav.support.title,
    });
    const contactLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.footer.nav.support.contactLink,
    });
    const supportLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.footer.nav.support.supportLink,
    });

    expect(companyTitle).toBeVisible();
    expect(aboutLink).toBeVisible();
    expect(legalTitle).toBeVisible();
    expect(privacyPolicyLink).toBeVisible();
    expect(termsOfServiceLink).toBeVisible();
    expect(supportTitle).toBeVisible();
    expect(contactLink).toBeVisible();
    expect(supportLink).toBeVisible();
  });

  it("renders the social links", () => {
    const xLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.footer.nav.social.x,
    });
    const facebookLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.footer.nav.social.facebook,
    });
    const instagramLink = screen.getByRole("link", {
      name: FIXTURE_SHARED.footer.nav.social.instragram,
    });

    expect(xLink).toBeVisible();
    expect(facebookLink).toBeVisible();
    expect(instagramLink).toBeVisible();
  });
});
