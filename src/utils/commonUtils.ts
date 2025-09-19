export class CommonUtils {
  static formatCurrency(amount: number): string {
    if (amount === null || amount === undefined || isNaN(amount)) return "₹0";

    const absAmount = Math.abs(amount);
    let displayValue = absAmount;
    let suffix = "";

    if (absAmount >= 10000000) {
      displayValue = absAmount / 10000000;
      suffix = "Cr";
    } else if (absAmount >= 100000) {
      displayValue = absAmount / 100000;
      suffix = "L";
    } else if (absAmount >= 1000) {
      displayValue = absAmount / 1000;
      suffix = "K";
    }

    // Format the absolute value first
    let formatted = new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(displayValue);

    // Add currency symbol manually (to avoid Intl putting it in wrong place for negatives)
    formatted = `₹${formatted}${suffix}`;

    // Handle negative amounts
    if (amount < 0) {
      formatted = `- ${formatted}`;
    }

    return formatted;
  }

  static formatMonth(labels: string[], format: "short" | "long"): string[] {
    return labels.map((label) => {
      const [month, year] = label.split(" "); // e.g. ["March", "2025"]

      if (!month || !year) return label; // fallback

      // Map full month name -> abbreviation
      const monthMap: Record<string, string> = {
        January: "Jan",
        February: "Feb",
        March: "Mar",
        April: "Apr",
        May: "May",
        June: "Jun",
        July: "Jul",
        August: "Aug",
        September: "Sep",
        October: "Oct",
        November: "Nov",
        December: "Dec",
      };

      return format === "short"
        ? `${monthMap[month] ?? month} ${year}`
        : `${month} ${year}`;
    });
  }

  static formatCurrencyInNumber(amount: number): string {
    if (amount === null || amount === undefined || isNaN(amount)) return "0";

    const absAmount = Math.abs(amount);
    let displayValue = absAmount;
    let suffix = "";

    if (absAmount >= 10000000) {
      displayValue = absAmount / 10000000;
      suffix = "Cr";
    } else if (absAmount >= 100000) {
      displayValue = absAmount / 100000;
      suffix = "L";
    } else if (absAmount >= 1000) {
      displayValue = absAmount / 1000;
      suffix = "K";
    }

    // Format the absolute value first (no currency style, just numbers)
    let formatted = new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 1,
    }).format(displayValue);

    // Add suffix
    formatted = `${formatted}${suffix}`;

    // Handle negative amounts
    if (amount < 0) {
      formatted = `- ${formatted}`;
    }

    return formatted;
  }

  static formatIndianCurrency = (amount: number): string => {
    if (amount === 0) return "₹ 0";

    // Convert to string and handle negative numbers
    const isNegative = amount < 0;
    const absAmount = Math.abs(amount);

    // Convert to string
    let numStr = absAmount.toString();

    // Add commas in Indian format (last 3 digits, then every 2 digits)
    if (numStr.length > 3) {
      const lastThree = numStr.slice(-3);
      const remaining = numStr.slice(0, -3);

      // Add commas every 2 digits from right to left for the remaining part
      const formattedRemaining = remaining.replace(
        /\B(?=(\d{2})+(?!\d))/g,
        ","
      );

      numStr = formattedRemaining + "," + lastThree;
    }

    return `${isNegative ? "-" : ""}₹ ${numStr}`;
  };

   static formatDate(dateStr: string): string {
    const monthMap: Record<string, string> = {
      Jan: "01",
      Feb: "02",
      Mar: "03",
      Apr: "04",
      May: "05",
      Jun: "06",
      Jul: "07",
      Aug: "08",
      Sep: "09",
      Oct: "10",
      Nov: "11",
      Dec: "12",
    };

    const parts = dateStr.split("-"); // ["11", "Nov", "99"]
    if (parts.length !== 3) return dateStr;

    const [day, monthText, yearPart] = parts;
    const month = monthMap[monthText] || "00";

    // Convert 2-digit year to full year (assume 1900-1999 if > 50 else 2000+)
    const year =
      yearPart.length === 2
        ? Number(yearPart) > 50
          ? `19${yearPart}`
          : `20${yearPart}`
        : yearPart;

    return `${day}-${month}-${year}`;
  }

}
