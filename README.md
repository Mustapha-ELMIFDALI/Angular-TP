# EnsetApp — Angular SSR Product Manager

**Author:** Mustapha ELMIFDALI
**GitHub:** [@mustapha-ELMIFDALI](https://github.com/mustapha-ELMIFDALI)
**Email:** mustaphamifdali2001@gmail.com

---

## Overview

EnsetApp is a full-stack-ready Angular 17+ application with **Server-Side Rendering (SSR)** powered by Express. It provides a product management interface with search, delete, and navigation features, built as part of a practical Angular training at ENSET Mohammedia.

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Framework   | Angular 17 (Standalone Components)  |
| Language    | TypeScript 5                        |
| Styling     | Bootstrap 5.3 + Bootstrap Icons     |
| SSR Engine  | Angular SSR (`@angular/ssr`) + Express |
| Testing     | Vitest + Angular Testing Utilities  |
| Bundler     | `@angular/build` (esbuild)          |
| Formatter   | Prettier                            |

---

## Features

- **Home page** with a call-to-action linking to the product catalog
- **Product listing** table with live search filter and delete action
- **Server-Side Rendering** for improved SEO and initial load performance
- **Responsive UI** using Bootstrap 5 grid and utility classes
- **Unit tests** for the service and components

---

## Project Structure

```
src/
├── app/
│   ├── home/                  # Home page component
│   ├── products/              # Products listing component
│   ├── services/
│   │   └── product.service.ts # HTTP data layer (CRUD + search)
│   ├── app.routes.ts          # Client-side routing
│   └── app.config.ts          # App & SSR configuration
├── main.ts                    # Client entry point
├── main.server.ts             # SSR entry point
├── server.ts                  # Express server
└── styles.css                 # Global styles
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9
- A running backend at `http://localhost:8083` (JSON Server or Spring Boot)

### Installation

```bash
git clone https://github.com/mustapha-ELMIFDALI/enset-app.git
cd enset-app
npm install
```

### Development Server

```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/`. The app hot-reloads on file changes.

### Production Build

```bash
npm run build
```

Artifacts are output to the `dist/` directory.

### SSR / Production Server

```bash
npm run build
npm run serve:ssr:enset-app
```

### Run Tests

```bash
npm test
```

---

## API Endpoints (Backend)

| Method | Endpoint                        | Description              |
|--------|---------------------------------|--------------------------|
| GET    | `/products`                     | Fetch all products       |
| GET    | `/products?name_like=:keyword`  | Search products by name  |
| GET    | `/products/:id`                 | Get single product       |
| DELETE | `/products/:id`                 | Delete a product         |

---

## Code Scaffolding

```bash
# Generate a new component
ng generate component component-name

# Generate a new service
ng generate service services/my-service
```

## Formatting

```bash
npx prettier --write .
```

---

## Resources

- [Angular Documentation](https://angular.dev)
- [Angular SSR Guide](https://angular.dev/guide/ssr)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.3/)
- [Vitest Docs](https://vitest.dev/)

---

*Built with passion by [Mustapha ELMIFDALI](https://github.com/mustapha-ELMIFDALI) — ENSET Mohammedia*
