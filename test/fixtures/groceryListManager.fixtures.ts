import type { UserDetails } from "@/contexts/AuthContext/AuthContext/AuthContext.type";

/**
 * Mocked data for the user details
 */
export const FIXTURE_USER_DETAILS: UserDetails = {
  initialsAvatarColor: "green",
  avatarUrl: "",
  firstName: "John",
  lastName: "Doe",
};

/**
 * Mocked data for the PageNotFound component
 */
export const FIXTURE_PAGE_NOT_FOUND = {
  logoLink: "Grocery List",
  title: "Ooops!",
  error: "Error",
  errorCode: "404",
  errorDescription: "- Page not found",
  message:
    "Sorry, the page you are looking for doesn't exist or it isn't available at the moment.",
};

/**
 * Mocked data for the shared components
 */
export const FIXTURE_SHARED = {
  // Logo component
  logo: {
    initials: "GL",
    fullName: "Grocery List",
  },
  // LogoHomeLink and FooterLogo components
  logoLink: {
    name: "Grocery List",
    link: "/",
  },
  nav: {
    // DesktopLinksList and MobileLinksList components
    homeLink: "Home",
    // MobileNavToggle component
    mobileNavBtn: "Mobile navigation",
    // MobileNav component
    mobileNavDialog: "Menu",
  },
  // FieldErrorMessage component
  fieldErrorMessage: {
    id: "1",
    message: "Something went wrong",
  },
  // FieldLabel component
  fieldLabel: {
    inputId: "my-input",
    labelText: "Field Label",
  },
  // SubmitMessage component
  submitMessage: {
    success: "Task completed successfully",
    error: "An error occurred",
  },
  // Credits component
  credits: {
    copyright: "Copyright",
    appName: "Grocery List",
    madeBy: "Made by",
    createdBy: "f29.pereira Opens in a new tab",
    gitHubLink: "https://github.com/f29pereira",
  },
  footer: {
    // FooterNav component
    nav: {
      company: {
        title: "Company",
        aboutLink: "About",
      },
      legal: {
        title: "Legal",
        privacyPolicyLink: "Privacy Policy",
        termsOfServiceLink: "Terms of Service",
      },
      support: {
        title: "Support",
        contactLink: "Contact",
        supportLink: "Support",
      },
      social: {
        x: "X",
        facebook: "Facebook",
        instragram: "Instagram",
      },
    },
  },
  // Step component
  step: {
    iconId: "step-icon",
    checkmarkIconId: "step-complete-icon",
    number: 1,
    stepUppercase: "STEP",
    description: "Account",
    circleContainerId: "step-circle-container",
    styles: {
      selected: "bg-green-900",
      notSelected: "bg-green-600",
    },
  },
};

/**
 * Mocked data for the shared UI components
 */
export const FIXTURE_SHARED_UI = {
  buttons: {
    close: "Close menu", // CloseButton component
    goBack: "Back", // GoBackButton component
    languageButton: {
      // LanguageList component
      languageList: {
        supportedLanguages: ["en", "pt"] as const,
        utils: {
          languageName: {
            en: "English",
            pt: "Português",
          },
          uppercaseCode: {
            en: "(EN)",
            pt: "(PT)",
          },
        },
      },
      label: "Switch language, current selected", // LanguageButton component
    },
    pillButton: "My Button", // PillButton component
    // ThemeSwitcher component
    themeSwitcher: {
      paragraph: "Select a theme",
      system: "System",
      light: "Light",
      dark: "Dark",
    },
  },
};

/**
 * Mocked data for the auth feature components
 */
export const FIXTURE_AUTH = {
  shared: {
    fields: {
      emailFieldLabel: "Email",
      passwordField: {
        label: "Password",
        toggleBtn: {
          showLabel: "Show password",
          dontShowLabel: "Hide password",
        },
        passwordRules: {
          list: {
            length: "Must be 8-64 characters long",
            upperCase: "At least 1 uppercase character",
            numeric: "At least 1 numeric character",
            special: "At least 1 special character (e.g ! @ # % $)",
          },
          validation: {
            checked: "Checked",
            unchecked: "Unchecked",
          },
        },
      },
      nameFields: {
        firstName: {
          inputId: "first-name",
          label: "First name",
        },
      },
      avatar: {
        addImageInput: {
          label: "Add Avatar Image",
          inputId: "avatar-image",
        },
        revertButton: "Revert to saved photo",
        deleteButton: "Remove saved photo",
        initialsAvatar: {
          changeColorButton: "Change avatar color",
          colorInput: "red",
        },
      },
    },
    loadingUser: "Loading your account ...",
  },
  signIn: {
    signInLink: {
      name: "Back to Login",
      link: "/sign-in",
    },
    forgotPasswordLink: {
      name: "Forgot Password ?",
      link: "/password-reset",
    },
  },
  signUp: {
    signUpLink: {
      message: "Don't have an account ?",
      name: "Sign Up",
      link: "/sign-up",
    },
  },
};

/**
 * Mocked data for error codes
 */
export const FIXTURE_ERROR_CODES = {
  firebase: {
    invalidEmail: "auth/invalid-email",
    invalidCredential: "auth/invalid-credential",
    networkRequestFailed: "auth/network-request-failed",
    tooManyRequests: "auth/too-many-requests",
    invalidUserToken: "auth/invalid-user-token",
    userTokenExpired: "auth/user-token-expired",
  },
  firestore: {
    unauthenticated: "unauthenticated",
    permissionDenied: "permission-denied",
    unavailable: "unavailable",
    notFound: "not-found",
  },
};

/**
 * Mocked data for error messages
 */
export const FIXTURE_ERROR_MESSAGES = {
  generic: "Sorry, something went wrong. Please try again later.",
  firebase: {
    userToken: "Your session has expired. Please sign in.",
    networkRequestFailed:
      "Network error. Please check your connection and try again.",
    tooManyRequests: "Too many attempts. Please wait a moment and try again.",
  },
  firestore: {
    getDoc: "This item no longer exists",
    updateDoc: "Couldn't save your changes. This item no longer exists",
    permissionDenied: "You don't have permission to save this. Please sign in.",
  },
};
