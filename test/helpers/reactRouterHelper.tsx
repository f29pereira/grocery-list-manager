import type { ReactElement } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { render } from "@testing-library/react";

/**
 * Test Render function: creates a new Data Router and renders a React element
 */
export function renderWithReactRouterProvider(ui: ReactElement) {
  const router = createMemoryRouter([{ path: "*", element: ui }], {});

  return {
    router,
    ...render(<RouterProvider router={router} />),
  };
}
