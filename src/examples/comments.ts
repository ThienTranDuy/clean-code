// ❌ BAD: Redundant comment
// Check to see if the employee is eligible for full benefits
if (employee.flags && HOURLY_FLAG && employee.age > 65) {
  // ...
}

// ✅ GOOD: Code explains itself
if (employee.isEligibleForFullBenefits()) {
  // ...
}

// ❌ BAD: Mumbling comment
function loadProperties(): void {
  try {
    const propertiesPath = getPropertiesPath();
    const properties = loadFromFile(propertiesPath);
    // ...
  } catch (e) {
    // No properties files means all defaults are loaded
    // But who loads the defaults? Where are they?
  }
}

// ✅ GOOD: Informative comment (when needed)
function matchesPattern(input: string): boolean {
  // Format: kk:mm:ss EEE, MMM dd, yyyy
  const timeMatcher = /\d{2}:\d{2}:\d{2} \w{3}, \w{3} \d{2}, \d{4}/;
  return timeMatcher.test(input);
}

// ✅ GOOD: Explanation of intent
function compareTo(other: Item): number {
  // We want to sort by priority first, then by name
  if (this.priority !== other.priority) {
    return this.priority - other.priority;
  }
  return this.name.localeCompare(other.name);
}

// ✅ GOOD: Warning of consequences
function performanceTest(): void {
  // Don't run unless you have some time to kill
  // This test takes 10+ minutes to complete
  for (let i = 0; i < 1000000; i++) {
    // heavy computation
  }
}

// ✅ GOOD: TODO comment
function processPayment(amount: number): void {
  // TODO: Implement retry logic for failed payments
  // TODO: Add support for multiple payment providers
  makePayment(amount);
}

// ❌ BAD: Commented-out code (DELETE IT!)
// function oldCalculation(x: number): number {
//   return x * 2 + 5;
// }
//
// const result = oldCalculation(10);
// console.log(result);

// ❌ BAD: Obvious comment
let dayOfMonth: number; // The day of the month

// ✅ GOOD: Legal comment (when required)
/**
 * Copyright (C) 2025 Company Name
 * Licensed under MIT License
 */

// ✅ GOOD: JSDoc for public APIs
/**
 * Calculates the total price including tax and discount
 *
 * @param basePrice - The base price before any adjustments
 * @param taxRate - Tax rate as decimal (e.g., 0.1 for 10%)
 * @param discountPercent - Discount percentage (0-100)
 * @returns The final price after tax and discount
 * @throws {Error} If taxRate is negative or discountPercent > 100
 */
function calculateFinalPrice(
  basePrice: number,
  taxRate: number,
  discountPercent: number
): number {
  if (taxRate < 0) {
    throw new Error('Tax rate cannot be negative');
  }
  if (discountPercent > 100) {
    throw new Error('Discount cannot exceed 100%');
  }

  const discountAmount = basePrice * (discountPercent / 100);
  const priceAfterDiscount = basePrice - discountAmount;
  const tax = priceAfterDiscount * taxRate;

  return priceAfterDiscount + tax;
}

// ✅ GOOD: No comment needed - code is clear
function isAdult(age: number): boolean {
  return age >= 18;
}

function getFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`;
}

