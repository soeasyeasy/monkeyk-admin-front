# Run Doc

## How to reproduce artifacts

Dependencies are already installed via `npm install`. No `.env.local` or other config files are needed — the project uses only the default Vite config from `vite.config.ts`.

## How to run the server

```bash
npx vite --port 5173
```

Vite will automatically pick the next free port (e.g. 5174) if 5173 is in use. The dev server serves the Vue 3 + Element Plus login page at the printed local URL.
