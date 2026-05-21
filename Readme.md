# testing-in-react---shopwise-project

A fully functional e-commerce app built specifically to practise React testing. The project is intentionally structured to make testing easy to learn — pure logic is separated from UI, and every layer of the testing pyramid has a clear target.

## Purpose

This project was built as a learning playground for React testing. The app itself is a minimal e-commerce store called **Shopwise**, featuring a product catalogue, shopping cart, login/signup forms, and an About page that fetches data from a public API.

The goal is **not** to ship this as a product — it's to have a real, well-structured codebase to write tests against.

## What You Will Test

| Layer | File | Type |
|---|---|---|
| Pure logic | `src/utils/cartUtils.js` | Unit tests |
| Form validation | `src/utils/formUtils.js` | Unit tests |
| Product UI | `src/components/features/ProductCard.jsx` | Component tests |
| Cart drawer | `src/components/features/CartDrawer.jsx` | Component tests |
| Login form | `src/components/features/LoginForm.jsx` | Component tests |
| Signup form | `src/components/features/SignupForm.jsx` | Component tests |
| API fetching | `src/pages/About.jsx` | Component tests (async) |

## Project Structure

```
src/
├── data/
│   └── products.js              # Mock product data
├── utils/
│   ├── cartUtils.js             # Pure cart calculation functions
│   └── formUtils.js             # Pure form validation functions
├── hooks/
│   ├── useCart.js               # Cart state and actions
│   ├── useFilters.js            # Search, filter, and sort logic
│   └── useFetch.js              # Reusable data fetching hook
├── components/
│   ├── ui/
│   │   ├── Button.jsx
│   │   └── Badge.jsx
│   ├── layout/
│   │   └── Header.jsx
│   └── features/
│       ├── ProductCard.jsx
│       ├── ProductGrid.jsx
│       ├── CartDrawer.jsx
│       ├── LoginForm.jsx
│       └── SignupForm.jsx
├── pages/
│   └── About.jsx                # Fetches quotes from public API
└── App.jsx                      # Composition root with React Router
```

## Key Concepts Demonstrated

- **Separation of concerns** — logic in hooks and utils, UI in components, pages composed from reusable pieces
- **Custom hooks** — `useCart`, `useFilters`, and `useFetch` keep components clean
- **Controlled forms** — single state object, universal `handleChange`, validation on submit
- **Async data fetching** — loading, success, and error states handled in `useFetch`
- **React Router** — client-side navigation between Shop, About, and Auth pages

## Testing Stack (to be added in class)

```bash
npm install -D vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

- **Vitest** — test runner for unit and component tests
- **React Testing Library** — tests components from the user's perspective
- **jest-dom** — extra matchers like `toBeInTheDocument()` and `toBeDisabled()`

## Getting Started

```bash
npm install
npm run dev
```

## Pages

| Route | Page |
|---|---|
| `/` | Shop — product catalogue with search, filter, and cart |
| `/about` | About — company info and a fetched inspirational quote |
| `/auth` | Auth — login and signup forms with validation |

## Learning Outcomes

By writing tests against this project you will be able to:

- Write unit tests for pure utility functions
- Test React components render correctly
- Simulate user interactions — click, type, submit
- Test form validation and error messages
- Test async components that fetch API data
- Choose the right test type for any given scenario