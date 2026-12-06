import { dayKey } from './format.js'

const KEY = 'shop-admin:v1'

export function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

function seed() {
  const products = [
    { id: 'p1', name: 'أرز مصري 1 كجم', category: 'بقالة', price: 32, stock: 48 },
    { id: 'p2', name: 'زيت عافية 1 لتر', category: 'بقالة', price: 95, stock: 22 },
    { id: 'p3', name: 'سكر 1 كجم', category: 'بقالة', price: 38, stock: 60 },
    { id: 'p4', name: 'شاي العروسة 250 جم', category: 'مشروبات', price: 65, stock: 14 },
    { id: 'p5', name: 'لبن جهينة 1 لتر', category: 'ألبان', price: 34, stock: 4 },
    { id: 'p6', name: 'مكرونة 400 جم', category: 'بقالة', price: 18, stock: 80 },
    { id: 'p7', name: 'صابون سائل 1 لتر', category: 'منظفات', price: 45, stock: 9 },
    { id: 'p8', name: 'بيض 30 بيضة', category: 'ألبان', price: 165, stock: 3 }
  ]

  // A week of demo sales so the chart and the totals have something real to show.
  const plan = [
    { daysAgo: 6, product: 0, qty: 6 },
    { daysAgo: 6, product: 2, qty: 4 },
    { daysAgo: 5, product: 1, qty: 3 },
    { daysAgo: 5, product: 4, qty: 5 },
    { daysAgo: 4, product: 3, qty: 2 },
    { daysAgo: 3, product: 5, qty: 9 },
    { daysAgo: 3, product: 0, qty: 3 },
    { daysAgo: 2, product: 7, qty: 2 },
    { daysAgo: 2, product: 1, qty: 4 },
    { daysAgo: 1, product: 2, qty: 6 },
    { daysAgo: 1, product: 4, qty: 6 },
    { daysAgo: 0, product: 0, qty: 5 },
    { daysAgo: 0, product: 5, qty: 7 }
  ]

  const sales = plan.map((entry, index) => {
    const date = new Date()
    date.setDate(date.getDate() - entry.daysAgo)
    date.setHours(10 + (index % 8), (index * 7) % 60, 0, 0)
    const product = products[entry.product]
    return {
      id: `s${index + 1}`,
      productId: product.id,
      productName: product.name,
      qty: entry.qty,
      unitPrice: product.price,
      total: product.price * entry.qty,
      at: date.toISOString(),
      day: dayKey(date)
    }
  })

  return { products, sales }
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return seed()
    const parsed = JSON.parse(raw)
    return {
      products: parsed.products || [],
      sales: parsed.sales || []
    }
  } catch {
    return seed()
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // storage blocked: keep working in memory for this session
  }
}
