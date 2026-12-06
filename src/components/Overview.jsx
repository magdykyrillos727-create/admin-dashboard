import SalesChart from './SalesChart.jsx'
import { dayKey, money, plainNumber, timeLabel } from '../lib/format.js'

export default function Overview({ products, sales }) {
  const today = dayKey(new Date())
  const todayRevenue = sales
    .filter((sale) => dayKey(sale.at) === today)
    .reduce((sum, sale) => sum + sale.total, 0)
  const weekRevenue = sales
    .filter((sale) => (Date.now() - new Date(sale.at).getTime()) / 86400000 < 7)
    .reduce((sum, sale) => sum + sale.total, 0)
  const stockValue = products.reduce((sum, product) => sum + product.price * product.stock, 0)
  const lowStock = products.filter((product) => product.stock <= 5)
  const recent = [...sales].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 6)

  return (
    <section>
      <div className="stat-grid">
        <div className="stat-card">
          <span>إيراد اليوم</span>
          <strong>{money(todayRevenue)}</strong>
        </div>
        <div className="stat-card">
          <span>إيراد الأسبوع</span>
          <strong>{money(weekRevenue)}</strong>
        </div>
        <div className="stat-card">
          <span>عدد المنتجات</span>
          <strong>{plainNumber(products.length)}</strong>
        </div>
        <div className="stat-card">
          <span>قيمة المخزون</span>
          <strong>{money(stockValue)}</strong>
        </div>
      </div>

      <SalesChart sales={sales} />

      <section className="card">
        <div className="card-head">
          <h2 className="card-title">مخزون منخفض</h2>
          <span className="card-note">{lowStock.length} منتج</span>
        </div>
        {lowStock.length === 0 ? (
          <p className="muted">كل المنتجات فوق الحد الأدنى.</p>
        ) : (
          <ul className="plain-list">
            {lowStock.map((product) => (
              <li key={product.id}>
                <span>{product.name}</span>
                <span className="badge badge-warn">باقي {product.stock}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card">
        <h2 className="card-title">آخر المبيعات</h2>
        {recent.length === 0 ? (
          <p className="muted">لا توجد مبيعات بعد. سجّل بيعاً من صفحة المنتجات.</p>
        ) : (
          <ul className="plain-list">
            {recent.map((sale) => (
              <li key={sale.id}>
                <span>
                  {sale.productName} <small className="muted">× {sale.qty}</small>
                </span>
                <span className="sale-meta">
                  <strong>{money(sale.total)}</strong>
                  <small>{timeLabel(sale.at)}</small>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  )
}
