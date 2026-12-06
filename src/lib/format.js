const number = new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 2 })

export function money(value) {
  return `${number.format(Number(value) || 0)} ج.م`
}

export function plainNumber(value) {
  return number.format(Number(value) || 0)
}

export function dayKey(date) {
  const d = new Date(date)
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

const DAY_LABELS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
// Short labels for the chart axis: three letters of the long name collide in Arabic.
const DAY_SHORT = ['أحد', 'اثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت']

/** Revenue per day for the last `count` days, oldest first. */
export function revenueByDay(sales, count = 7) {
  const days = []
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    const date = new Date()
    date.setDate(date.getDate() - offset)
    days.push({
      key: dayKey(date),
      label: DAY_LABELS[date.getDay()],
      short: DAY_SHORT[date.getDay()],
      total: 0
    })
  }
  const index = new Map(days.map((day) => [day.key, day]))
  sales.forEach((sale) => {
    const bucket = index.get(dayKey(sale.at))
    if (bucket) bucket.total += Number(sale.total) || 0
  })
  return days
}

export function timeLabel(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(date)
}
