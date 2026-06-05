# Product Catalog

A React product-listing application built with Vite. It lists products with search, category, price, and brand filters, paginated results, and a detailed product view. Data is served by the public [DummyJSON](https://dummyjson.com/) API.

## Tech Stack

| Concern         | Choice                                |
| --------------- | ------------------------------------- |
| Build tool      | Vite 8                                |
| UI              | React 19                              |
| Routing         | React Router 7                        |
| Data fetching   | TanStack Query (React Query) 5        |
| HTTP client     | Axios (with interceptors)             |
| Styling         | Tailwind CSS 4 (`@tailwindcss/vite`)  |
| Icons           | react-icons                           |

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

The project reads the API base URL from an environment variable. A `.env` file is expected at the project root:

```bash
# .env
VITE_API_URL='https://dummyjson.com/'
```

> Vite only exposes variables prefixed with `VITE_` to the client. If you change the URL, restart the dev server.

### 3. Run the app

```bash
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Project Structure

```
src/
├── api/                    # API layer
│   ├── interceptor.js      # Axios instances + response interceptor
│   ├── data-service.js     # Thin get/post/put/... wrappers
│   ├── api.js              # Endpoint paths
│   ├── product-list/       # getProducts (list, search, category filter)
│   ├── product-details/    # getProductDetails
│   └── sidebar/            # getCategory
├── components/             # Reusable, presentational UI
│   ├── pagination.jsx      # Controlled pagination with ellipsis
│   ├── loader.jsx          # Loading spinner
│   └── no-data.jsx         # Empty state
├── layout/list/            # Shell: navbar, sidebar (filters), main layout
├── pages/                  # Route entry points (thin wrappers)
├── section/                # Feature views (product-list, product-details)
└── routes/                 # React Router configuration
```

## Architectural Decisions

- **Feature-based folders.** Code is grouped by feature (`product-list`, `product-details`, `sidebar`) rather than by file type, so each feature's API call and view sit close together. `pages/` holds thin route wrappers; `section/` holds the actual feature UI.

- **Centralized API layer.** All network access flows through `api/interceptor.js` → `api/data-service.js`. Axios instances carry the base URL and a response interceptor that maps HTTP status codes to consistent errors (e.g. clearing storage on 401). Endpoint paths live in one place (`api/api.js`). Components never call Axios directly.

- **Server state via React Query.** Product lists, details, and categories are cached and refetched by TanStack Query. Query keys encode the inputs (`["productList", page, category, search]`), so changing a filter or page transparently fetches/serves the right cache entry, with `isLoading` driving UI state.

- **URL as the source of truth for filters.** Search, category, price, page, and brand selections are stored in the URL query string via `useSearchParams`. This makes filtered/paginated states shareable and bookmarkable, survives refreshes, and keeps the sidebar and list in sync without a global store.

- **Reusable presentational components.** `Pagination`, `Loader`, and `NoData` are controlled, prop-driven, and feature-agnostic so they can be dropped into any view (the details page reuses `Pagination` as an image carousel).

- **Custom checkbox/radio controls.** Native inputs are visually hidden (`peer sr-only`) and styled with a sibling element, because native checkboxes don't honor custom borders/border-radius consistently once `accent-color` is applied across browsers.

## Assumptions Made

- The DummyJSON API is the backend; its response shape (`{ products, total, skip, limit }`, category slugs, etc.) is treated as the contract.
- A fixed page size of **10** items per page is used for the product list.
- **Category is single-select** (radio), while **brands are multi-select** (checkboxes), matching how the list endpoint filters by a single category.
- Brands are a hardcoded list (`Apple, Samsung, Huawei, Xiaomi, Oppo`) since DummyJSON has no dedicated brands endpoint.
- No authentication is required; the app is read-only against a public API.
- Filters that the API doesn't natively support (price range, brand) are wired into the URL but not all are applied server-side yet (see Improvements).

## Improvements If Given More Time

- **Apply all filters end-to-end.** Price range and brand are captured in the URL but not yet sent to / applied against the API. Client-side filtering (and combining multiple filters) would make them functional.
- **Error and empty UX.** Add an error state component and use React Query's `isError`/`error` and `isFetching` (for background refetches) alongside the existing `Loader`/`NoData`.
- **Debounce search.** Debounce the search input so each keystroke doesn't trigger a request.
- **TypeScript.** Add types for API responses and component props to catch the string/number bugs that surfaced during development (e.g. page params from the URL).
- **Testing.** Unit tests for `Pagination`'s page-range logic and the API/data-service layer; component tests for filter interactions.
- **Accessibility & polish.** Skeleton loaders instead of spinners, keyboard/focus handling on the pagination and filters, and `aria` labels throughout.
- **Performance.** Prefetch the next page, and use `keepPreviousData` so the list doesn't flash empty between pages.
- **Configurable page size** and persisted scroll position when navigating back from details.
```
