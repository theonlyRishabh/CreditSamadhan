export interface EmiInput {
  principal: number;
  annualRate: number;
  tenureMonths: number;
}

export interface EmiResult {
  emi: number;
  principal: number;
  totalInterest: number;
  totalPayment: number;
  interestRatio: number;
  interestPercentage: number;
  annualRate: number;
  tenureMonths: number;
}

export interface AmortizationRow {
  month: number;
  openingBalance: number;
  emi: number;
  principalPaid: number;
  interestPaid: number;
  closingBalance: number;
}

export interface SavedCalculation {
  id: string;
  createdAt: string;
  label: string;
  input: EmiInput;
  emi: number;
  totalInterest: number;
  totalPayment: number;
}

export interface Preset {
  id: string;
  name: string;
  description: string;
  input: EmiInput;
}

export type TenureUnit = "months" | "years";

export type Theme = "light" | "dark";
