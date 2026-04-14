# EnsetApp — Angular SSR Project

**Author:** Mustapha ELMIFDALI  
**GitHub:** [@mustapha-ELMIFDALI](https://github.com/mustapha-ELMIFDALI)  
**Email:** mustaphamifdali2001@gmail.com

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Angular 21 |
| Language | TypeScript 5.9 |
| Styling | Bootstrap 5.3 + Bootstrap Icons |
| SSR | Angular SSR (Express) |
| Testing | Vitest |
| Bundler | Angular Build (@angular/build) |

## Project Structure

```
src/
├── app/
│   ├── home/          # Home page component
│   ├── products/      # Products listing component
│   ├── services/      # Product service (data layer)
│   ├── app.routes.ts  # Client-side routing
│   └── app.config.ts  # App configuration
├── main.ts            # Client entry point
├── main.server.ts     # SSR entry point
└── server.ts          # Express server
```

## Getting Started

### Prerequisites

- Node.js >= 20
- npm >= 11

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

Navigate to `http://localhost:4200/`. The app reloads automatically on file changes.

### Build

```bash
npm run build
```

Build artifacts are stored in the `dist/` directory.

### SSR / Production

```bash
npm run build
npm run serve:ssr:enset-app
```

### Unit Tests

```bash
npm test
```

## Code Scaffolding

```bash
# Generate a new component
ng generate component component-name

# List all available schematics
ng generate --help
```

## Formatting

This project uses Prettier for code formatting:

```bash
npx prettier --write .
```

## Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular CLI Reference](https://angular.dev/tools/cli)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.3/)
- [Vitest Docs](https://vitest.dev/)

---

*Built with passion by [Mustapha ELMIFDALI](https://github.com/mustapha-ELMIFDALI)*
