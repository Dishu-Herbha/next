import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function formatCurrency(value) {
    const num = Number(value);
    if (isNaN(num)) return '₹ 0';

    if (num >= 10000000) {
        return `₹ ${(num / 10000000).toFixed(2)}Cr`;
    }
    if (num >= 100000) {
        return `₹ ${(num / 100000).toFixed(2)}L`;
    }
    return `₹ ${num.toLocaleString('en-IN')}`;
}

export const formatIndianNumber = (value: number): string => {
    // Math.abs ensures the displayed number is always non-negative.
    const absoluteValue = Math.abs(value);
    // The 'en-IN' locale correctly formats numbers with commas for thousands, lakhs, and crores.
    return new Intl.NumberFormat('en-IN').format(absoluteValue);
};