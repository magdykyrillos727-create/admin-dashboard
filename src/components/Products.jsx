import { useMemo, useState } from 'react'
import Modal from './Modal.jsx'
import { money, plainNumber } from '../lib/format.js'

const EMPTY_FORM = { name: '', category: 'بقالة', price: '', stock: '' }

export default function Products({ products, onSave, onDelete, onSale }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('الكل')
  const [editing, setEditing] = useState(null)
  const [selling, setSelling] = useState(null)
  const [qty, setQty] = useState(1)

  const categories = useMemo(
    () => ['الكل', ...Array.from(new Set(products.map((product) => product.category)))],
    [products]
  )

  const visible = products.filter((product) => {
    const matchesQuery = !query.trim() || product.name.includes(query.trim())
    const matchesCategory = category === 'الكل' || product.category === category
    return matchesQuery && matchesCategory
  })

  const submitProduct = (event) => {
    event.preventDefault()
    if (!editing.name.trim()) return
    onSave({
      ...editing,
      name: editing.name.trim(),
      price: Number(editing.price) || 0,
      stock: Number(editing.stock) || 0
    })
    setEditing(null)
  }

  const submitSale = (event) => {
    event.preventDefault()
    const count = Math.max(1, Math.min(Number(qty) || 1, selling.stock))
    onSale(selling, count)
    setSelling(null)
    setQty(1)
  }

  return (
    <section>
      <div className="toolbar">
        <input
          className="search"
          value={query}
          placeholder="ابحث باسم المنتج"
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="button" className="btn btn-primary" onClick={() => setEditing({ ...EMPTY_FORM })}>
          + منتج
        </button>
      </div>

      <div className="chips">
        {categories.map((item) => (
          <button
            type="button"
            key={item}
            className={item === category ? 'chip active' : 'chip'}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="card product-card">
        {visible.length === 0 ? (
          <p className="muted">لا توجد منتجات مطابقة.</p>
        ) : (
          <ul className="product-list">
            {visible.map((product) => (
              <li key={product.id} className={product.stock <= 5 ? 'product-row low' : 'product-row'}>
                <div className="product-main">
                  <strong>{product.name}</strong>
                  <span className="muted">
                    {product.category} · {money(product.price)}
                  </span>
                </div>
                <div className="product-stock">
                  <span>المخزون</span>
                  <strong>{plainNumber(product.stock)}</strong>
                </div>
                <div className="product-actions">
                  <button
                    type="button"
                    className="btn btn-sell"
                    disabled={product.stock === 0}
                    onClick={() => {
                      setSelling(product)
                      setQty(1)
                    }}
                  >
                    بيع
                  </button>
                  <button type="button" className="btn-icon" onClick={() => setEditing({ ...product })}>
                    تعديل
                  </button>
                  <button type="button" className="btn-icon danger" onClick={() => onDelete(product.id)}>
                    حذف
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {editing && (
        <Modal title={editing.id ? 'تعديل منتج' : 'إضافة منتج'} onClose={() => setEditing(null)}>
          <form onSubmit={submitProduct} className="modal-form">
            <label className="field">
              <span className="field-label">اسم المنتج</span>
              <input
                value={editing.name}
                onChange={(event) => setEditing({ ...editing, name: event.target.value })}
                placeholder="مثال: أرز مصري 1 كجم"
              />
            </label>
            <label className="field">
              <span className="field-label">القسم</span>
              <input
                value={editing.category}
                onChange={(event) => setEditing({ ...editing, category: event.target.value })}
                placeholder="بقالة، ألبان، منظفات..."
              />
            </label>
            <div className="grid-2">
              <label className="field">
                <span className="field-label">السعر (ج.م)</span>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={editing.price}
                  onChange={(event) => setEditing({ ...editing, price: event.target.value })}
                />
              </label>
              <label className="field">
                <span className="field-label">الكمية في المخزون</span>
                <input
                  type="number"
                  min="0"
                  value={editing.stock}
                  onChange={(event) => setEditing({ ...editing, stock: event.target.value })}
                />
              </label>
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              حفظ المنتج
            </button>
          </form>
        </Modal>
      )}

      {selling && (
        <Modal title={`تسجيل بيع — ${selling.name}`} onClose={() => setSelling(null)}>
          <form onSubmit={submitSale} className="modal-form">
            <p className="muted">
              السعر {money(selling.price)} · المتاح {plainNumber(selling.stock)}
            </p>
            <label className="field">
              <span className="field-label">الكمية</span>
              <input
                type="number"
                min="1"
                max={selling.stock}
                value={qty}
                onChange={(event) => setQty(event.target.value)}
              />
            </label>
            <p className="sale-total">
              الإجمالي: <strong>{money((Number(qty) || 0) * selling.price)}</strong>
            </p>
            <button type="submit" className="btn btn-primary btn-block">
              تأكيد البيع
            </button>
          </form>
        </Modal>
      )}
    </section>
  )
}
