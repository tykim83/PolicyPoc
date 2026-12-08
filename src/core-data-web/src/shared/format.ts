import type { Address } from './types'

// Dates are stored in UTC (e.g. end date 23:59Z): show them as stored,
// not shifted into the browser's time zone.
export function formatDate(value: string | null | undefined): string {
  if (!value) return ''
  return new Date(value.length === 10 ? `${value}T00:00:00Z` : value)
    .toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' })
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return ''
  return `${formatDate(value)} ${value.slice(11, 16)}`
}

export function formatMoney(value: number | null | undefined, currency = 'GBP'): string {
  if (value == null) return ''
  return value.toLocaleString('en-GB', { style: 'currency', currency, maximumFractionDigits: 2, minimumFractionDigits: 0 })
}

// "GBP" -> "£", "EUR" -> "€"
export function currencySymbol(currency = 'GBP'): string {
  return (0).toLocaleString('en-GB', { style: 'currency', currency }).replace(/[\d.,\s]/g, '')
}

// "FullyComprehensive" -> "Fully Comprehensive"
export function splitWords(value: string | null | undefined): string {
  return (value ?? '').replace(/([a-z])([A-Z])/g, '$1 $2')
}

// Empty when nothing but the default country was entered.
export function formatAddress(address: Address | null | undefined): string {
  if (!address || ![address.line1, address.town, address.postcode].some(Boolean)) return ''
  return [address.line1, address.line2, address.line3, address.town, address.county, address.postcode, address.country]
    .filter(Boolean)
    .join(', ')
}

// "01/03/2021 – 31/05/2024", "From 01/03/2021", "Until 31/05/2024" or ''.
export function formatPeriod(start: string | null | undefined, end: string | null | undefined): string {
  if (start && end) return `${formatDate(start)} – ${formatDate(end)}`
  if (start) return `From ${formatDate(start)}`
  if (end) return `Until ${formatDate(end)}`
  return ''
}

export function personName(p: { title?: string | null; firstName?: string | null; middleName?: string | null; lastName?: string | null }): string {
  return [p.title, p.firstName, p.middleName, p.lastName].filter(Boolean).join(' ')
}
