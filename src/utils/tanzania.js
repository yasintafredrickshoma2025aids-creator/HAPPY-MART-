/**
 * HappyMart – Tanzania Configuration Utilities
 * Centralised location defaults, phone validation,
 * and region data for the Tanzanian market.
 */

/* ---- Map defaults ---- */
export const TZ_DEFAULT_CENTER = { lat: -6.792354, lng: 39.209083 }
export const TZ_DEFAULT_ZOOM   = 13   // city-level view of Dar es Salaam

/* ---- Country config ---- */
export const TZ_COUNTRY_CODE   = 'TZ'
export const TZ_CALLING_CODE   = '+255'
export const TZ_CURRENCY_CODE  = 'TZS'
export const TZ_CURRENCY_SYMBOL= 'TSh'

/* ---- Tanzanian regions (for address forms) ---- */
export const TZ_REGIONS = [
  'Dar es Salaam',
  'Mwanza',
  'Arusha',
  'Mbeya',
  'Morogoro',
  'Tanga',
  'Dodoma',
  'Zanzibar',
  'Kilimanjaro',
  'Iringa',
  'Lindi',
  'Mara',
  'Mtwara',
  'Pwani',
  'Ruvuma',
  'Shinyanga',
  'Singida',
  'Tabora',
  'Kagera',
  'Kigoma',
  'Rukwa',
  'Simiyu',
  'Geita',
  'Katavi',
  'Njombe',
  'Songwe',
]

/* ---- Dar es Salaam districts ---- */
export const DSM_DISTRICTS = [
  'Ilala',
  'Kinondoni',
  'Temeke',
  'Ubungo',
  'Kigamboni',
]

/* ---- Product categories ---- */
export const PRODUCT_CATEGORIES = [
  'Fashion & Clothing',
  'Shoes & Footwear',
  'Accessories & Jewelry',
  'Electronics',
  'Phones & Tablets',
  'Home & Kitchen',
  'Beauty & Personal Care',
  'Baby & Kids',
  'Sports & Outdoors',
  'Books & Stationery',
  'Food & Groceries',
  'Health & Wellness',
  'Tools & Hardware',
  'Toys & Games',
  'Other',
]

/* ---- Phone number validation ---- */
/**
 * Validate a Tanzanian phone number.
 *
 * Valid formats:
 *   +255 7xx xxx xxx   (international)
 *   0 7xx xxx xxx      (local with leading 0)
 *   7xx xxx xxx        (local without 0)
 *
 * Network prefixes (as of 2024): 71x, 74x, 75x, 76x, 77x, 78x
 */
export function validateTanzanianPhone(phone) {
  if (!phone || typeof phone !== 'string') return false
  const digits = phone.replace(/[\s\-().]/g, '')

  // Strip country code
  let local = digits
  if (local.startsWith('+255')) local = local.slice(4)
  else if (local.startsWith('255')) local = local.slice(3)
  else if (local.startsWith('0')) local = local.slice(1)

  // Must be exactly 9 digits starting with 6 or 7
  return /^[67]\d{8}$/.test(local)
}

/**
 * Format a local phone to display form.
 * '0712345678' → '+255 712 345 678'
 */
export function formatTanzanianPhone(phone) {
  if (!phone) return ''
  const digits = phone.replace(/\D/g, '')
  let local = digits
  if (local.startsWith('255')) local = local.slice(3)
  else if (local.startsWith('0')) local = local.slice(1)

  if (local.length !== 9) return phone // return as-is if unexpected length

  return `+255 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`
}

/* ---- Example placeholder values for forms ---- */
export const TZ_PLACEHOLDERS = {
  phone:        '+255 712 345 678',
  city:         'Dar es Salaam',
  street:       'Msimbazi Street, Ilala',
  shopAddress:  'Kariakoo Market, Dar es Salaam',
  price:        'e.g. 25000',
}
