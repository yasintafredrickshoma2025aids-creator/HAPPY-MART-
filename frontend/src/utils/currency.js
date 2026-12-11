/**
 * HappyMart – Tanzania Currency Utilities
 * All prices are stored as plain numbers (TZS).
 * These helpers convert them to the TSh display format.
 */

/**
 * Format a numeric TZS amount to display string.
 * formatTZS(15000)  → "TSh 15,000"
 * formatTZS(85000)  → "TSh 85,000"
 * formatTZS(1500000)→ "TSh 1,500,000"
 */
export function formatTZS(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) return 'TSh –'

  return (
    'TSh ' +
    Math.round(amount).toLocaleString('en-TZ', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
  )
}

/**
 * Format a price range.
 * formatTZSRange(10000, 50000) → "TSh 10,000 – TSh 50,000"
 */
export function formatTZSRange(min, max) {
  return `${formatTZS(min)} – ${formatTZS(max)}`
}

/**
 * Parse a user-entered price string to a number.
 * Strips "TSh", commas and whitespace.
 * Returns NaN if the result is not a finite positive number.
 */
export function parseTZS(str) {
  const cleaned = String(str).replace(/[Tt][Ss][Hh]/g, '').replace(/,/g, '').trim()
  const value = parseFloat(cleaned)
  return isFinite(value) && value >= 0 ? value : NaN
}

/** Minimum and maximum sensible product prices (TZS). */
export const TZS_MIN_PRICE = 100
export const TZS_MAX_PRICE = 100_000_000
