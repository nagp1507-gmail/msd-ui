# SWIFT Message Search — Enterprise Banking Console

A production-quality React 19 + TypeScript application for searching and
investigating SWIFT/MX messages, built with a fully configuration-driven
search form and results grid.

## Tech Stack

- React 19 + TypeScript + Vite
- Material UI v6 (theme, components, date pickers)
- AG Grid Community (results grid)
- React Hook Form + Zod (form state & validation)
- TanStack React Query (server state: mutation for search, queries for dropdowns)
- Axios (HTTP client, interceptor-based)
- React Router v6
- SCSS for global styling, MUI `sx` / theme for component styling

## Getting Started

```bash
npm install
npm run dev        # start local dev server (http://localhost:5173)
npm run build      # production build (uses .env.production)
npm run build:qa   # QA build (uses .env.qa)
npm run lint
npm run format
```

The app currently runs entirely on **mock data** (`VITE_USE_MOCK_DATA=true`
in `.env.development`). Flip that flag to `false` and point
`VITE_API_BASE_URL` at a real backend to switch over — no component code
needs to change (see "Backend cut-over" below).

## Architecture

```
src/
  api/                  axios instance, interceptors, endpoint constants
  components/
    Navbar/              top navigation (config-driven)
    Common/               Button, Input, Select, DatePicker, RangeInput,
                          Loader, EmptyState — the only reusable primitives
                          every feature is built from
  features/
    message-search/
      types/              SearchFieldConfig, SwiftMessage, criteria types
      constants/          SEARCH_FIELDS (the 26 search criteria),
                          MESSAGE_GRID_COLUMNS, validation messages
      mock/                realistic banking mock dataset + lookup data
      services/            messageSearchService, lookupService
      hooks/                useMessageSearch (mutation), useDropdownOptions (query)
      utils/                zod schema builder, form → criteria mapper,
                          AG Grid cell formatters
      components/
        SearchForm/         DynamicSearchForm + FieldRenderer
        ResultsGrid/        AG Grid wrapper
  layouts/                MainLayout (Navbar + <Outlet />)
  pages/                  MessageSearchPage (composes form + grid)
  routes/                 AppRoutes, route path constants
  theme/                  design tokens + MUI theme
  constants/              app-wide labels
```

### The search form is 100% configuration-driven

Every one of the 26 search fields (UETR, Message Type, Amount range,
Currency multi-select, Source/Target Application, dates, ISIN, etc.) is a
single entry in:

```
src/features/message-search/constants/searchFields.config.ts
```

`FieldRenderer.tsx` is the **only** place that switches on field `type`
(text, select, multiselect, daterange, numberrange, amountrange, ...). To
add a brand-new field, add one object to `SEARCH_FIELDS` — no component
changes. To turn any field into a range field, change its `type` to one of
the `*range` types — the same `RangeInput` component renders the From/To
pair automatically.

Validation is equally declarative: `buildValidationSchema.ts` reads each
field's `validation` block (`required`, `minLength`, `maxLength`, `pattern`,
`min`, `max`, `fromLessThanOrEqualTo`) and generates the matching Zod schema
at runtime, including cross-field "From ≤ To" checks for every range field.

### Results grid behavior

- Hidden on initial page load — matches real banking search screens.
- Appears **below** the search form on the same page after clicking
  Search (never navigates to a new page).
- Column definitions live in `gridColumns.config.ts` — pagination, sorting,
  filtering, resizing, and a quick-search box are all wired in
  `ResultsGrid.tsx` with zero per-column code.

### Backend cut-over (mock → real API)

1. `messageSearchService.searchMessages()` — replace the mock-filter branch
   with the existing `apiClient.post(API_ENDPOINTS.messages.search, criteria)`
   call (already implemented, just gated behind `VITE_USE_MOCK_DATA`).
2. `lookupService.getOptions()` — same pattern, already implemented behind
   the same flag.
3. Set `VITE_USE_MOCK_DATA=false` and a real `VITE_API_BASE_URL`.

No component, hook, or page needs to change.

### Auth

`src/api/axios.ts` already reads a bearer token from storage and attaches
it to every request via a request interceptor. Wire up your real auth
provider by replacing `getAuthToken()` — everything else (error handling,
timeout, correlation ID header) is already in place.

## Environments

- `.env.development` — mock data on, local API base URL
- `.env.qa` — mock data off, QA gateway URL
- `.env.production` — mock data off, production gateway URL

## Notes / Next Steps

- `react-hook-form` + `zod` currently validate on blur; switch `mode` in
  `DynamicSearchForm.tsx` if you want on-change validation instead.
- AG Grid is currently client-side paginated against the full mock/API
  result set; swapping to server-side row model only touches
  `ResultsGrid.tsx` and `messageSearchService.searchMessages()`.
- Dark theme tokens are already scaffolded in `theme.ts`
  (`darkThemeOptions`) — wire up a theme toggle in `MainLayout` when needed.
