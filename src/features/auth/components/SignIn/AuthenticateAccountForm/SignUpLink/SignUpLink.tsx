import { useTranslation } from "react-i18next";
import AppLink from "@/components/ui/Links/AppLink/AppLink";

/**
 * Renders the sign up link
 */
export default function SignUpLink() {
  // Translation
  const { t } = useTranslation();

  return (
    <div className="flex justify-center items-center gap-2">
      <p className="text-paragraph">{t("forms.signIn.signUp-message")}</p>
      <AppLink
        styles="font-bold 
                      text-base text-link
                      theme-transition
                      hover:text-link-hover 
                      hover:underline hover:underline-offset-8 
                      hover:decoration-text-link"
        to="/sign-up"
      >
        {t("forms.signIn.signUp-link")}
      </AppLink>
    </div>
  );
}
