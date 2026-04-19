const currencyFormatter = new Intl.NumberFormat("en-IN", {
  currency: "INR",
  maximumFractionDigits: 0,
  style: "currency",
});

const compactCurrencyFormatter = new Intl.NumberFormat("en-IN", {
  currency: "INR",
  maximumFractionDigits: 1,
  notation: "compact",
  style: "currency",
});

const decimalFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 1,
});

const wholeNumberFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

export const formatCompactCurrency = (value: number) => compactCurrencyFormatter.format(value);
export const formatCurrency = (value: number) => currencyFormatter.format(value);
export const formatDecimal = (value: number) => decimalFormatter.format(value);
export const formatWholeNumber = (value: number) => wholeNumberFormatter.format(Math.round(value));
