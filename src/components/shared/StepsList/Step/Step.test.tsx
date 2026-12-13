import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n/i18nForTests";
import { FIXTURE_SHARED } from "../../../../../test/fixtures/groceryListManager.fixtures";
import Step from "./Step";

const stepFixture = FIXTURE_SHARED.step;

/**
 * Unit test for component: Step
 */
describe("Step component", () => {
  it("renders an icon for the given step number 'STEP' text, step number and description", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <Step
          isSelected={false}
          isCompleted={false}
          number={stepFixture.number}
          description={stepFixture.description}
        />
      </I18nextProvider>,
    );

    const icon = screen.getByTestId("step-icon");
    const number = screen.getByText(
      `${stepFixture.stepUppercase} ${stepFixture.number}`,
    );
    const description = screen.getByText(stepFixture.description);

    expect(icon).toBeVisible();
    expect(number).toBeVisible();
    expect(description).toBeVisible();
  });

  it("renders a light green background color if the step isn't selected", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <Step
          isSelected={false}
          isCompleted={false}
          number={stepFixture.number}
          description={stepFixture.description}
        />
      </I18nextProvider>,
    );

    expect(screen.getByTestId(stepFixture.circleContainerId)).toHaveClass(
      stepFixture.styles.notSelected,
    );
  });

  it("renders a dark green background color if the step is selected", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <Step
          isSelected={true}
          isCompleted={false}
          number={stepFixture.number}
          description={stepFixture.description}
        />
      </I18nextProvider>,
    );

    expect(screen.getByTestId(stepFixture.circleContainerId)).toHaveClass(
      stepFixture.styles.selected,
    );
  });

  it("renders a checkmark icon if the step is complete", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <Step
          isSelected={false}
          isCompleted={true}
          number={stepFixture.number}
          description={stepFixture.description}
        />
      </I18nextProvider>,
    );

    expect(screen.getByTestId("step-complete-icon")).toBeVisible();
  });
});
