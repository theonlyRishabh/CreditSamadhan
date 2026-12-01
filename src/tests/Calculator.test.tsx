import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { CalculatorProvider } from "../context/CalculatorContext";
import { ToastProvider } from "../context/ToastContext";
import { CalculatorSection } from "../components/calculator/CalculatorSection";

function renderCalculator() {
  return render(
    <ToastProvider>
      <CalculatorProvider>
        <CalculatorSection />
      </CalculatorProvider>
    </ToastProvider>,
  );
}

describe("EMI calculator", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows the default EMI and recalculates when the amount changes", async () => {
    const user = userEvent.setup();
    renderCalculator();

    await waitFor(() => {
      expect(screen.getByText("₹20,517")).toBeInTheDocument();
    });

    const amount = screen.getByLabelText("Loan amount") as HTMLInputElement;
    expect(amount.value).toBe("10,00,000");

    await user.clear(amount);
    await user.type(amount, "2000000");

    expect(amount.value).toBe("20,00,000");
    await waitFor(() => {
      expect(screen.getByText("₹41,033")).toBeInTheDocument();
    });
  });

  it("keeps the range slider and the number input synchronized", async () => {
    renderCalculator();

    const slider = screen.getByLabelText("Loan amount slider") as HTMLInputElement;
    const amount = screen.getByLabelText("Loan amount") as HTMLInputElement;

    fireEvent.change(slider, { target: { value: "500000" } });
    await waitFor(() => {
      expect(amount.value).toBe("5,00,000");
    });
    expect(slider.value).toBe("500000");

    fireEvent.change(amount, { target: { value: "750000" } });
    await waitFor(() => {
      expect(slider.value).toBe("750000");
    });
  });

  it("switches tenure between months and years", async () => {
    const user = userEvent.setup();
    renderCalculator();

    await user.click(screen.getByRole("button", { name: "Years" }));
    const tenure = screen.getByLabelText("Loan tenure") as HTMLInputElement;
    expect(tenure.value).toBe("5");

    await user.clear(tenure);
    await user.type(tenure, "10");

    expect(tenure.value).toBe("10");
    await waitFor(() => {
      expect(screen.getByText("₹12,399")).toBeInTheDocument();
    });
  });

  it("applies loan presets and clears the active state after edits", async () => {
    const user = userEvent.setup();
    renderCalculator();

    const homePreset = screen.getByRole("button", { name: "Home" });
    await user.click(homePreset);

    expect(homePreset).toHaveAttribute("aria-pressed", "true");
    expect((screen.getByLabelText("Loan amount") as HTMLInputElement).value).toBe(
      "50,00,000",
    );
    expect((screen.getByLabelText("Annual interest rate") as HTMLInputElement).value).toBe(
      "8.4",
    );
    expect((screen.getByLabelText("Loan tenure") as HTMLInputElement).value).toBe("240");

    const amount = screen.getByLabelText("Loan amount") as HTMLInputElement;
    fireEvent.change(amount, { target: { value: "6000000" } });

    await waitFor(() => {
      expect(homePreset).toHaveAttribute("aria-pressed", "false");
    });
  });

  it("shows an accessible error and preserves the last valid plan", async () => {
    const user = userEvent.setup();
    renderCalculator();

    const amount = screen.getByLabelText("Loan amount") as HTMLInputElement;
    await user.clear(amount);
    fireEvent.blur(amount);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Enter a loan amount");
    expect(screen.getByText(/Showing your last valid plan/)).toBeInTheDocument();
    expect(screen.getByText("₹20,517")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset calculator" }));
    await waitFor(() => {
      expect((screen.getByLabelText("Loan amount") as HTMLInputElement).value).toBe(
        "10,00,000",
      );
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("saves the current calculation to localStorage", async () => {
    const user = userEvent.setup();
    renderCalculator();

    await user.click(screen.getByRole("button", { name: "Save plan" }));

    const stored = localStorage.getItem("emi-studio-calculations");
    expect(stored).not.toBeNull();
    expect(stored).toContain('"emi":20516.53');
    expect(screen.getByText("Plan saved")).toBeInTheDocument();
  });
});
