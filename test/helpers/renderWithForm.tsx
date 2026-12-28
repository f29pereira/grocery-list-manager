import type { ReactElement, ReactNode } from "react";
import { render } from "@testing-library/react";
import { FormProvider, useForm } from "react-hook-form";

/**
 * Test Render function: creates a new Form Provider and renders a React element
 */
export function renderWithForm(ui: ReactElement, defaultValues = {}) {
  function Wrapper({ children }: { children: ReactNode }) {
    const methods = useForm({ defaultValues });
    return <FormProvider {...methods}>{children}</FormProvider>;
  }

  return render(ui, { wrapper: Wrapper });
}
