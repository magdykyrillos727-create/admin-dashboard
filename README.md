# لوحة تحكم — Shop Admin Dashboard

A small admin dashboard for a mini-market: products with stock, search and category
filter, add/edit/delete, a one-tap sale that decrements stock, and a dashboard with
today/week revenue, stock value, low-stock warnings and a seven-day revenue chart.

Arabic-first and right-to-left, built for a 390px phone.

**Live demo:** https://magdykyrillos727-create.github.io/admin-dashboard/

## What works

- Product list with search by name and category filter chips
- Add, edit and delete products (name, category, price, stock)
- Record a sale for a product: quantity is capped at what is in stock, stock goes down,
  the sale is written to history with its total and time
- Totals: revenue today, revenue for the last 7 days, number of products, stock value
- Low-stock list (5 or fewer left) and the last six sales
- Seven-day revenue bar chart, drawn with CSS from the real sales records
- Data survives a reload

## Stack

- React 18 + Vite 5
- Plain CSS (no UI or chart library), Cairo font with a system fallback
- No backend, no database, no API keys

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview
```

## Where the data lives

Everything is stored in `localStorage` under the key `shop-admin:v1`:

```json
{
  "products": [{ "id": "p1", "name": "...", "category": "...", "price": 32, "stock": 48 }],
  "sales": [{ "id": "s1", "productId": "p1", "qty": 5, "unitPrice": 32, "total": 160, "at": "2026-12-06T10:07:00.000Z" }]
}
```

Nothing is sent anywhere. Clearing site data deletes it. A real shop would need a server
and a shared database so several devices see the same stock.

## Project structure

```
src/
  App.jsx                    state, tabs, product save/delete and sale recording
  components/
    Overview.jsx             totals, low stock, recent sales
    SalesChart.jsx           seven-day revenue bars
    Products.jsx             search, filter, product list, add/edit and sale modals
    Modal.jsx                shared dialog
  lib/
    store.js                 localStorage load/save + demo seed data
    format.js                money formatting, day buckets, time labels
  styles.css                 mobile-first layout
```

## Notes

- The demo starts with eight products and a week of sample sales so the chart and the
  totals show real numbers. Delete or edit them freely.
- Money is formatted in Egyptian pounds; change the currency string in `src/lib/format.js`.
