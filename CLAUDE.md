# PintarMenabung Frontend

React 19 frontend untuk aplikasi PintarMenabung. Terhubung ke backend Laravel di `http://127.0.0.1:8000`.

## Stack

- **Framework**: React 19.2.5
- **Build Tool**: Vite 8 + Bun
- **Routing**: React Router 7 — package name `react-router` (bukan `react-router-dom`), semua import dari `'react-router'`
- **HTTP Client**: Axios 1.16 (`src/services/api.js`)
- **Styling**: Tailwind CSS 4 (utility-first, tidak ada custom CSS)

## Dev

```bash
bun dev    # start dev server
bun build  # production build
```

## Struktur

```
src/
├── services/
│   └── api.js              # axios instance, base URL, interceptor JWT
├── context/
│   └── AuthContext.jsx     # auth state, login/register/logout
├── components/
│   ├── ProtectedRoute.jsx  # redirect ke /login jika belum auth
│   ├── Navbar.jsx          # navigasi + logout
│   └── Modal.jsx           # overlay modal reusable
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Category.jsx        # CRUD kategori
│   └── Currency.jsx        # CRUD mata uang
└── App.jsx                 # BrowserRouter + Routes
```

## Arsitektur

**Auth**: JWT token disimpan di `localStorage` key `token` dan `user`. `AuthContext` expose `{ user, login, register, logout }`. Semua halaman selain Login/Register dibungkus `ProtectedRoute`.

**API calls**: Semua request lewat `src/services/api.js` — axios instance dengan:
- `baseURL: http://127.0.0.1:8000/api`
- Request interceptor: inject `Authorization: Bearer <token>`
- Response interceptor: jika 401 → clear localStorage → redirect `/login`

**Pola halaman CRUD** (Category & Currency ikuti pola yang sama):
```jsx
const [items, setItems] = useState([])
const [modal, setModal] = useState(null) // 'create' | 'edit' | 'delete'
const [selected, setSelected] = useState(null)
const [form, setForm] = useState(emptyForm)

// fetch → render tabel → buka modal → submit → fetchUlang → tutup modal
```

## Routes

| Path | Komponen | Auth |
|------|----------|------|
| `/login` | Login | Publik |
| `/register` | Register | Publik |
| `/categories` | Category | Protected |
| `/currencies` | Currency | Protected |
| `/*` | → `/categories` | — |

## Konvensi

- Komponen: PascalCase, satu file per halaman
- State lokal: `useState` — tidak ada global state manager
- Styling: Tailwind class langsung di JSX, tidak ada file CSS terpisah
- Warna primer: `emerald-600` (hijau — tema tabungan)
- Bahasa UI: Indonesia
