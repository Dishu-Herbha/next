import {
  FinancialAnalysisData,
  FinancialAnalysisMetric,
} from "@/models/financial-analysis/types";

export type KPITone = "positive" | "negative";

export type KPIItem = {
  title: string;
  actual: number;
  minIdeal: number;
  maxIdeal: number;
  tone: KPITone;
  guidance: string | null;
  score: number;
  actualPercentage: number;
  idealPercentage: number;
  actualValue: number;
  idealValue: number;
  color: string;
};

// Helper function to parse percentage from string
const parsePercentage = (value: string): number => {
  const parsed = parseFloat(value);
  return isNaN(parsed) ? 0 : parsed;
};

// Helper function to parse currency value from string
const parseValue = (value: string): number => {
  const parsed = parseFloat(value);
  return isNaN(parsed) ? 0 : parsed;
};

// Helper function to parse ideal value range (prioritize value ranges over percentage ranges)
const parseIdealValueRange = (
  metric: FinancialAnalysisMetric
): { min: number; max: number } => {
  // First try to parse the ideal_value_range if it exists and contains currency values
  if (metric.ideal_value_range && metric.ideal_value_range.includes("₹")) {
    const currencyMatch = metric.ideal_value_range.match(
      /₹([\d,]+)\s*-\s*₹([\d,]+)/
    );
    if (currencyMatch) {
      return {
        min: parseFloat(currencyMatch[1].replace(/,/g, "")),
        max: parseFloat(currencyMatch[2].replace(/,/g, "")),
      };
    }
  }

  // Fallback to ideal_range for currency ranges
  const currencyMatch = metric.ideal_range.match(/₹([\d,]+)\s*-\s*₹([\d,]+)/);
  if (currencyMatch) {
    return {
      min: parseFloat(currencyMatch[1].replace(/,/g, "")),
      max: parseFloat(currencyMatch[2].replace(/,/g, "")),
    };
  }

  // For percentage ranges, we'll use the ideal_value to calculate ranges
  // This is a fallback when we don't have explicit value ranges
  const idealValue = parseValue(metric.ideal_value);
  if (idealValue > 0) {
    // Create a reasonable range around the ideal value (±20%)
    return {
      min: idealValue * 0.8,
      max: idealValue * 1.2,
    };
  }

  return { min: 0, max: 0 };
};

// Helper function to determine tone based on color
const getToneFromColor = (color: string): KPITone => {
  return color === "#26A670" ? "positive" : "negative";
};

// Map a single metric to KPI item
const mapMetricToKPI = (metric: FinancialAnalysisMetric): KPIItem => {
  const idealRange = parseIdealValueRange(metric);
  const actualPercentage = parsePercentage(metric.user_actual_per);
  const actualValue = parseValue(metric.user_value);
  const idealPercentage = parsePercentage(metric.ideal_per);
  const idealValue = parseValue(metric.ideal_value);
  const score = parseFloat(metric.financial_score);

  // Always use actual values instead of percentages
  const actualDisplay = actualValue;

  return {
    title: metric.scoring_metrics,
    actual: actualDisplay,
    minIdeal: idealRange.min,
    maxIdeal: idealRange.max,
    tone: getToneFromColor(metric.color),
    guidance: metric.guidance,
    score,
    actualPercentage,
    idealPercentage,
    actualValue,
    idealValue,
    color: metric.color,
  };
};

export const mapFinancialAnalysisData = (data: FinancialAnalysisData) => {
  return {
    expenseManagement:
      data.expense_Liability_Management.expense_liability_management.map(
        mapMetricToKPI
      ),
    assetAllocation:
      data.assets_Allocation.assets_allocation.map(mapMetricToKPI),
    emergencyPlanning:
      data.emergency_Planning.emergency_planning.map(mapMetricToKPI),
    netWorth: parseValue(data.net_worth),
    creditScore: parseValue(data.credit_score),
    creditCardsList: data.credit_cards_list,
  };
};
