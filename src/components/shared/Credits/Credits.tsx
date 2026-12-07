import { FaRegCopyright } from "@/assets/icons/icon";
import { useTranslation } from "react-i18next";

/**
 * Renders the app credits with:
 * - Copyright icon
 * - Year
 * - Project name
 * - GitHub repo link
 */
export default function Credits() {
  const { t } = useTranslation();

  const currentDate = new Date().getFullYear();

  return (
    <div
      className="font-bold 
              text-slate-700 dark:text-slate-300 text-sm 
                lg:font-normal lg:text-base"
    >
      <div className="flex flex-col lg:flex-row lg:justify-center">
        <div className="flex justify-center items-center mb-4 lg:mb-0">
          <span className="sr-only">{t("credits.copyright")}</span>
          <FaRegCopyright className="text-lg mr-2" aria-hidden="true" />
          <span className="mr-2">{currentDate}</span>
          <span className="mr-2">Grocery List</span>
        </div>

        <div className="flex justify-center items-center">
          <span className="mr-1">{t("credits.made-by")}</span>
          <a
            className="rounded-sm
                  font-bold
                  text-base text-link
                  focus-visible:focus-ring focus-visible:outline-offset-2
                  focus-visible:dark:bg-transparent
                  theme-transition
                hover:text-link-hover 
                  hover:underline hover:underline-offset-8 
                  hover:decoration-text-link"
            href="https://github.com/f29pereira"
            target="_blank"
            rel="noopener noreferrer"
          >
            f29.pereira
            <span className="sr-only">{t("credits.new-tab")}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
