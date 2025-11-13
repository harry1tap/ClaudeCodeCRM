import { format, formatDistance, formatRelative } from 'date-fns'

export function formatDate(date: string | Date, formatStr: string = 'PP') {
  return format(new Date(date), formatStr)
}

export function formatDateTime(date: string | Date) {
  return format(new Date(date), 'PPp')
}

export function formatRelativeTime(date: string | Date) {
  return formatRelative(new Date(date), new Date())
}

export function formatDistanceTime(date: string | Date) {
  return formatDistance(new Date(date), new Date(), { addSuffix: true })
}

export function formatCurrency(amount: number, currency: string = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

export function formatNumber(num: number) {
  return new Intl.NumberFormat('en-US').format(num)
}
