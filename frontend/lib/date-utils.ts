// Persian (Jalali) to Gregorian date conversion functions

// Check if a Jalali year is a leap year
export function isJalaliLeapYear(year: number): boolean {
  return [1, 5, 9, 13, 17, 22, 26, 30].includes(year % 33)
}

// Get the number of days in a Jalali month
export function getDaysInJalaliMonth(month: number, year: number): number {
  if (month <= 6) return 31
  if (month <= 11) return 30
  return isJalaliLeapYear(year) ? 30 : 29
}

// Convert Jalali date to Gregorian date
export function jalaliToGregorian(jalaliYear: number, jalaliMonth: number, jalaliDay: number): Date {
  // Jalali years starting the 33-year rule
  const breaks = [
    -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178,
  ]

  // Calculate Jalali days
  let jdn = 0
  const bl = breaks.length
  const gy = jalaliYear + 621
  let leapJ = -14
  let jp = breaks[0]

  if (jalaliYear >= breaks[bl - 1]) {
    jdn = -1
  }

  // Find the limiting years for the Jalali year jalaliYear
  let jump
  for (let i = 1; i < bl; i += 1) {
    const jm = breaks[i]
    jump = jm - jp
    if (jalaliYear < jm) {
      break
    }
    leapJ = leapJ + (jump / 33) * 8 + (jump % 33) / 4
    jp = jm
  }
  const n = jalaliYear - jp

  // Find the number of leap years from AD 621 to the beginning of the current Jalali year
  leapJ = leapJ + (n / 33) * 8 + ((n % 33) + 3) / 4
  if (jump % 33 === 4 && jump - n === 4) {
    leapJ += 1
  }

  // And the same in the Gregorian calendar (until the year gy)
  const leapG = Math.floor(gy / 4) - Math.floor(((Math.floor(gy / 100) + 1) * 3) / 4) - 150

  // Determine the Gregorian date of Farvardin the 1st
  const march = 20 + leapJ - leapG

  // Find how many years have passed since the last leap year
  if (jalaliMonth > 1 || (jalaliMonth === 1 && jalaliDay > 1)) {
    jalaliDay = jalaliDay + (isJalaliLeapYear(jalaliYear) ? 31 : 30)
  }

  // Calculate Gregorian year, month, and day from Jalali date
  const jd =
    Math.floor((jalaliYear - 1) * 365.25) +
    Math.floor(((jalaliMonth > 6 ? 6 : jalaliMonth) - 1) * 30.6) +
    (jalaliMonth > 6 ? (jalaliMonth - 7) * 30 + 30 : 0) +
    jalaliDay +
    1948320.5

  // Convert Julian day number to Gregorian date
  const z = Math.floor(jd)
  const f = jd - z

  let a
  if (z >= 2299161) {
    a = Math.floor((z - 1867216.25) / 36524.25)
    a = z + 1 + a - Math.floor(a / 4)
  } else {
    a = z
  }

  const b = a + 1524
  const c = Math.floor((b - 122.1) / 365.25)
  const d = Math.floor(365.25 * c)
  const e = Math.floor((b - d) / 30.6001)

  const gDay = b - d - Math.floor(30.6001 * e) + f
  const gMonth = e - (e > 13.5 ? 13 : 1)
  let gYear = c - (gMonth > 2.5 ? 4716 : 4715)

  // Adjust for the Gregorian calendar
  if (gYear <= 0) {
    gYear -= 1
  }

  return new Date(gYear, gMonth - 1, Math.floor(gDay))
}

// Convert Gregorian date to Jalali date
export function gregorianToJalali(date: Date): { year: number; month: number; day: number } {
  const gy = date.getFullYear()
  const gm = date.getMonth() + 1
  const gd = date.getDate()

  const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]
  let jy = gy - 621
  const gy2 = gm > 2 ? gy + 1 : gy
  let days =
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) -
    80 +
    gd +
    g_d_m[gm - 1]
  jy += 33 * Math.floor(days / 12053)
  days %= 12053
  jy += 4 * Math.floor(days / 1461)
  days %= 1461

  if (days > 365) {
    jy += Math.floor((days - 1) / 365)
    days = (days - 1) % 365
  }

  const jm = days < 186 ? Math.ceil(days / 31) : Math.ceil((days - 186) / 30) + 6
  const jd = days < 186 ? ((days - 1) % 31) + 1 : ((days - 187) % 30) + 1

  return { year: jy, month: jm, day: jd }
}

// Format a date as ISO string
export function formatDateForApi(date: Date | null): string | null {
  if (!date) return null
  return date.toISOString()
}

// Format a date to a human-readable Persian format
export function formatPersianDate(dateString: string): string {
  try {
    const date = new Date(dateString)
    const jalaliDate = gregorianToJalali(date)
    return `${jalaliDate.year}/${jalaliDate.month.toString().padStart(2, "0")}/${jalaliDate.day
      .toString()
      .padStart(2, "0")}`
  } catch (e) {
    console.error("Error formatting date:", e)
    return dateString
  }
}

// Function to format a date to a human-readable Persian relative format
export function formatPersianRelativeTime(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()

  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const months = Math.floor(days / 30)
  const years = Math.floor(months / 12)

  if (years > 0) {
    return `${years} سال پیش`
  } else if (months > 0) {
    return `${months} ماه پیش`
  } else if (days > 0) {
    return `${days} روز پیش`
  } else if (hours > 0) {
    return `${hours} ساعت پیش`
  } else if (minutes > 0) {
    return `${minutes} دقیقه پیش`
  } else {
    return "چند ثانیه پیش"
  }
}
