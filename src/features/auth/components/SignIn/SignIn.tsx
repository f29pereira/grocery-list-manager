import { useTranslation } from "react-i18next";
import Card from "@/components/shared/Card/Card";
import LogoHomeLink from "@/components/ui/Links/LogoHomeLink/LogoHomeLink";
import CardContentWrapper from "@/components/shared/Card/CardContentWrapper/CardContentWrapper";
import AuthenticateAccountForm from "./AuthenticateAccountForm/AuthenticateAccountForm";
import SignUpLink from "./AuthenticateAccountForm/SignUpLink/SignUpLink";
import Circles from "@/components/shared/Icons/GlowingIcons/Circles/Circles";

/**
 * Renders the user authentication with:
 * - Email and Password sign in form and forgot password link
 * - TO DO: Google Authentication button
 * - Sign up link
 */
export default function SignIn() {
  // Translation
  const { t } = useTranslation();

  return (
    <Card styles="relative w-full lg:w-150">
      <div className="flex justify-center mb-10">
        <LogoHomeLink />
      </div>

      <CardContentWrapper>
        {/*Main title*/}
        <h1
          className="mb-8
                  font-black 
                  text-center text-xl text-title
                  focus-visible:outline-none
                  md:text-2xl"
        >
          {t("forms.signIn.title")}
        </h1>

        <AuthenticateAccountForm />

        {/*TO DO: Add Google account*/}

        {/*Sign Up link*/}
        <div className="mt-10 mb-4">
          <SignUpLink />
        </div>
      </CardContentWrapper>

      <Circles />
    </Card>
  );
}
