import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const calculatorDataPath = path.resolve(__dirname, "../data/calculator.json");

let calculatorMetaPromise;

const roundToSingleDecimal = (value) => Math.round(value * 10) / 10;

const calculateSubsidy = (systemSizeKw) => {
  if (systemSizeKw <= 1) {
    return 30000;
  }

  if (systemSizeKw <= 2) {
    return 60000;
  }

  if (systemSizeKw <= 3) {
    return 78000;
  }

  const additionalEligibleKw = Math.min(7, Math.max(0, systemSizeKw - 3));
  return 78000 + Math.round(additionalEligibleKw * 7800);
};

const findLocation = (calculatorMeta, city) => {
  const normalizedCity = String(city ?? "").trim().toLowerCase();

  if (!normalizedCity) {
    return (
      calculatorMeta.cities.find((item) => item.name === calculatorMeta.defaultCity) ??
      calculatorMeta.cities[0]
    );
  }

  return (
    calculatorMeta.cities.find((item) => item.name.toLowerCase() === normalizedCity) ??
    calculatorMeta.cities.find(
      (item) =>
        item.name.toLowerCase().includes(normalizedCity) ||
        normalizedCity.includes(item.name.toLowerCase()),
    ) ??
    calculatorMeta.cities.find((item) => item.name === calculatorMeta.defaultCity) ??
    calculatorMeta.cities[0]
  );
};

export const getCalculatorMeta = async () => {
  if (!calculatorMetaPromise) {
    calculatorMetaPromise = readFile(calculatorDataPath, "utf8").then((raw) => JSON.parse(raw));
  }

  return calculatorMetaPromise;
};

export const calculateSolarEstimate = async ({ bill, city }) => {
  const calculatorMeta = await getCalculatorMeta();
  const location = findLocation(calculatorMeta, city);

  const normalizedBill = Number.isFinite(Number(bill))
    ? Math.max(500, Math.round(Number(bill)))
    : calculatorMeta.defaultBill;

  const monthlyUnits = normalizedBill / location.costPerUnit;
  const recommendedSystemSizeKw = roundToSingleDecimal(Math.max(1, monthlyUnits / 120));
  const annualGenerationUnits = Math.round(recommendedSystemSizeKw * 1440);
  const annualSavings = Math.round(annualGenerationUnits * location.costPerUnit);
  const monthlySavings = Math.round(annualSavings / 12);
  const roofRequiredSqft = Math.ceil(recommendedSystemSizeKw * 80);
  const grossPrice = Math.round(recommendedSystemSizeKw * 65000);
  const subsidy = calculateSubsidy(recommendedSystemSizeKw);
  const discount = recommendedSystemSizeKw >= 10 ? 35000 : 22000;
  const effectiveCost = Math.max(0, grossPrice - subsidy - discount);
  const paybackYears = annualSavings > 0 ? roundToSingleDecimal(effectiveCost / annualSavings) : 0;
  const co2SavedTons = roundToSingleDecimal(recommendedSystemSizeKw * 1.35);
  const lifetimeSavings = Math.round(annualSavings * 25 - effectiveCost);

  return {
    bill: normalizedBill,
    city: location.name,
    state: location.state,
    costPerUnit: location.costPerUnit,
    monthlyUnits: Math.round(monthlyUnits),
    recommendedSystemSizeKw,
    annualGenerationUnits,
    annualSavings,
    monthlySavings,
    roofRequiredSqft,
    grossPrice,
    subsidy,
    discount,
    effectiveCost,
    paybackYears,
    co2SavedTons,
    lifetimeSavings,
  };
};
