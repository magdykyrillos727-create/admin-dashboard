import { useEffect, useState } from 'react'
import Overview from './components/Overview.jsx'
import Products from './components/Products.jsx'
import { loadState, saveState, uid } from './lib/store.js'
import { dayKey, money } from './lib/format.js'

export default function App() {
  const [state, setState] = useState(loadState)
  const [tab, setTab] = useState('overview')
  const [flash, setFlash] = useState('')

  useEffect(() => saveState(state), [state])

  useEffect(() => {
    if (!flash) return undefined
    const timer = setTimeout(() => setFlash(''), 2200)
    return () => clearTimeout(timer)
  }, [flash])

  const saveProduct = (product) => {
    setState((prev) => {
      const exists = product.id && prev.products.some((item) => item.id === product.id)
      return {
        ...prev,
        products: exists
          ? prev.products.map((item) => (item.id === product.id ? product : item))
          : [{ ...product, id: uid('p') }, ...prev.products]
      }
    })
    setFlash('تم حفظ المنتج')
  }

  const deleteProduct = (id) => {
    setState((prev) => ({ ...prev, products: prev.products.filter((item) => item.id !== id) }))
    setFlash('تم حذف المنتج')
  }

  const recordSale = (product, qty) => {
    const now = new Date()
    setState((prev) => ({
      products: prev.products.map((item) =>
        item.id === product.id ? { ...item, stock: Math.max(0, item.stock - qty) } : item
      ),
      sales: [
        {
          id: uid('s'),
          productId: product.id,
          productName: product.name,
          qty,
          unitPrice: product.price,
          total: product.price * qty,
          at: now.toISOString(),
          day: dayKey(now)
        },
        ...prev.sales
      ]
    }))
    setFlash(`تم تسجيل بيع ${product.name} — ${money(product.price * qty)}`)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            م
          </span>
          <div>
            <h1>متجر النخيل</h1>
            <p>لوحة إدارة المنتجات والمبيعات</p>
          </div>
        </div>
        <span className="today">{new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())}</span>
      </header>

      <nav className="tabs" aria-label="أقسام اللوحة">
        <button
          type="button"
          className={tab === 'overview' ? 'tab active' : 'tab'}
          onClick={() => setTab('overview')}
        >
          نظرة عامة
        </button>
        <button
          type="button"
          className={tab === 'products' ? 'tab active' : 'tab'}
          onClick={() => setTab('products')}
        >
          المنتجات
        </button>
      </nav>

      <main>
        {tab === 'overview' ? (
          <Overview products={state.products} sales={state.sales} />
        ) : (
          <Products
            products={state.products}
            onSave={saveProduct}
            onDelete={deleteProduct}
            onSale={recordSale}
          />
        )}
      </main>

      {flash ? <div className="toast">{flash}</div> : null}
    </div>
  )
}
