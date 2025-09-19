/**
 * Formats currency values in Indian notation with L (Lakh), Cr (Crore), etc.
 */
export const formatIndianCurrency = (value: number): string => {
  if (value === 0) return "₹0";

  const absValue = Math.abs(value);
  const isNegative = value < 0;
  const prefix = isNegative ? "-₹" : "₹";

  if (absValue >= 10000000) {
    // Crore (1,00,00,000 and above)
    const crores = absValue / 10000000;
    if (crores >= 100) {
      return `${prefix}${crores.toFixed(0)} Cr`;
    } else if (crores >= 10) {
      return `${prefix}${crores.toFixed(1)} Cr`;
    } else {
      return `${prefix}${crores.toFixed(2)} Cr`;
    }
  } else if (absValue >= 100000) {
    // Lakh (1,00,000 and above)
    const lakhs = absValue / 100000;
    if (lakhs >= 100) {
      return `${prefix}${lakhs.toFixed(0)} L`;
    } else if (lakhs >= 10) {
      return `${prefix}${lakhs.toFixed(1)} L`;
    } else {
      return `${prefix}${lakhs.toFixed(2)} L`;
    }
  } else if (absValue >= 1000) {
    // Thousand (1,000 and above)
    const thousands = absValue / 1000;
    if (thousands >= 100) {
      return `${prefix}${thousands.toFixed(0)} K`;
    } else if (thousands >= 10) {
      return `${prefix}${thousands.toFixed(1)} K`;
    } else {
      return `${prefix}${thousands.toFixed(2)} K`;
    }
  } else {
    // Less than 1000
    return `${prefix}${absValue.toFixed(0)}`;
  }
};

/**
 * Alternative formatter with more precise control
 */
export const formatIndianCurrencyDetailed = (
  value: number,
  maxDecimals: number = 2
): string => {
  if (value === 0) return "₹0";

  const absValue = Math.abs(value);
  const isNegative = value < 0;
  const prefix = isNegative ? "-₹" : "₹";

  if (absValue >= 10000000) {
    // Crore
    const crores = absValue / 10000000;
    const decimals =
      crores >= 100
        ? 0
        : crores >= 10
        ? Math.min(1, maxDecimals)
        : Math.min(2, maxDecimals);
    return `${prefix}${crores.toFixed(decimals)} Cr`;
  } else if (absValue >= 100000) {
    // Lakh
    const lakhs = absValue / 100000;
    const decimals =
      lakhs >= 100
        ? 0
        : lakhs >= 10
        ? Math.min(1, maxDecimals)
        : Math.min(2, maxDecimals);
    return `${prefix}${lakhs.toFixed(decimals)} L`;
  } else if (absValue >= 1000) {
    // Thousand
    const thousands = absValue / 1000;
    const decimals =
      thousands >= 100
        ? 0
        : thousands >= 10
        ? Math.min(1, maxDecimals)
        : Math.min(2, maxDecimals);
    return `${prefix}${thousands.toFixed(decimals)} K`;
  } else {
    // Less than 1000
    return `${prefix}${absValue.toFixed(0)}`;
  }
};

/**
 * Formats currency with conditional spacing between number and suffix
 * @param value - The numeric value to format
 * @param options - Configuration options
 */
export const formatIndianCurrencyWithSpacing = (
  value: number,
  options: {
    maxDecimals?: number;
    suffixSpacing?: {
      L?: boolean; // Lakh - default: true (space)
      Cr?: boolean; // Crore - default: true (space)
      K?: boolean; // Thousand - default: true (space)
    };
  } = {}
): string => {
  if (value === 0) return "₹ 0";

  const { maxDecimals = 2, suffixSpacing = {} } = options;
  const { L = true, Cr = true, K = true } = suffixSpacing;

  const absValue = Math.abs(value);
  const isNegative = value < 0;
  const prefix = isNegative ? "-\u20B9 " : "\u20B9 ";

  if (absValue >= 10000000) {
    // Crore
    const crores = absValue / 10000000;
    const decimals =
      crores >= 100
        ? 0
        : crores >= 10
        ? Math.min(1, maxDecimals)
        : Math.min(2, maxDecimals);
    const space = Cr ? " " : "";
    return `${prefix}${crores.toFixed(decimals)}${space}Cr`;
  } else if (absValue >= 100000) {
    // Lakh
    const lakhs = absValue / 100000;
    const decimals =
      lakhs >= 100
        ? 0
        : lakhs >= 10
        ? Math.min(1, maxDecimals)
        : Math.min(2, maxDecimals);
    const space = L ? " " : "";
    return `${prefix}${lakhs.toFixed(decimals)}${space}L`;
  } else if (absValue >= 1000) {
    // Thousand
    const thousands = absValue / 1000;
    const decimals =
      thousands >= 100
        ? 0
        : thousands >= 10
        ? Math.min(1, maxDecimals)
        : Math.min(2, maxDecimals);
    const space = K ? " " : "";
    return `${prefix}${thousands.toFixed(decimals)}${space}K`;
  } else {
    // Less than 1000
    return `${prefix}${absValue.toFixed(0)}`;
  }
};
