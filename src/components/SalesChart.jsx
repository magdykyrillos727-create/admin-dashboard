import { money, revenueByDay } from '../lib/format.js'

/**
 * Seven-day revenue chart drawn with plain CSS bars: no chart library, and it
 * stays readable on a 390px screen because each bar is a flex column.
 */
export default function SalesChart({ sales }) {
  const days = revenueByDay(sales, 7)
  const max = Math.max(...days.map((day) => day.total), 1)
  const weekTotal = days.reduce((sum, day) => sum + day.total, 0)

  return (
    <section className="card">
      <div className="card-head">
        <h2 className="card-title">إيراد آخر 7 أيام</h2>
        <span className="card-note">{money(weekTotal)}</span>
      </div>
      <div className="chart" role="img" aria-label={`إيراد آخر سبعة أيام: ${money(weekTotal)}`}>
        {days.map((day) => (
          <div className="chart-col" key={day.key}>
            <span className="chart-value">{day.total ? Math.round(day.total) : ''}</span>
            <div className="chart-track">
              <div
                className="chart-bar"
                style={{ height: `${Math.max((day.total / max) * 100, day.total ? 6 : 0)}%` }}
              />
            </div>
            <span className="chart-label">{day.label.slice(0, 3)}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
