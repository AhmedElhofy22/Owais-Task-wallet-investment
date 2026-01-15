import { Platform } from "react-native";
import dayjs from "dayjs";

export const isAndroid = Platform.OS === "android";
export const isIos = Platform.OS === "ios";

/**
 * Formats a number as currency in SAR format
 * @param amount - The amount to format
 * @returns Formatted string like "8,500.00 SAR"
 */
export const formatCurrency = (amount: number): string => {
  return `${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} SAR`;
};

/**
 * Formats a date to a human-readable string
 * @param date - The date to format (Date object or ISO string)
 * @returns Formatted string like "Jan 15, 2024" or "Today", "Yesterday"
 */
export const formatDate = (date: Date | string): string => {
  const dateObj = dayjs(date);
  const today = dayjs().startOf("day");
  const yesterday = today.subtract(1, "day");
  const dateToCheck = dateObj.startOf("day");

  if (dateToCheck.isSame(today)) {
    return "Today";
  } else if (dateToCheck.isSame(yesterday)) {
    return "Yesterday";
  } else {
    return dateObj.format("MMM D, YYYY");
  }
};
