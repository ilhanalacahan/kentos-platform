# Kentos

**Kentos** is a modular **akıllı şehircilik / kurumsal yönetim** platform built as
a **pnpm monorepo**: one NestJS API (local JWT auth + RBAC over PostgreSQL) serves
a React SPA, and a typed **`@kentos/shared`** package carries the API contracts so
the web and mobile clients talk to the backend the same way. Each module owns a
dedicated PostgreSQL **schema** with **Turkish** physical table/column names — the
code/API layer stays English/camelCase (see [`docs/veritabani-sozlugu.md`](./docs/veritabani-sozlugu.md)).

**Backend:** NestJS · TypeScript · TypeORM (PostgreSQL) · JWT (access + refresh) ·
bcrypt · class-validator.
**Frontend:** React 19 · Vite · Tailwind v4 · shadcn/ui · TanStack Router + Query.
**Mobile:** Expo (React Native).
**Shared:** `@kentos/shared` — DTO models, service interfaces, and axios
client implementations consumed by the frontend and mobile.

## Workspaces

- **`shared/`** (`@kentos/shared`) — the typed contract layer (single source
  of truth for API shapes).
- **`backend/`** (`@kentos/backend`) — NestJS API; serves `backend/static/`
  (the built SPA) alongside `/api`, so the web app runs from one process.
- **`frontend/`** (`@kentos/frontend`) — the React SPA; compiles into
  `backend/static/`.
- **`mobile/`** (`@kentos/mobile`) — the Expo app, same `@kentos/shared`
  contracts.

## API convention

Every endpoint is **`/api/<module>/<resource>`**. Server-side modules live under
`backend/src/modules/<module>/`; each owns its own PostgreSQL schema. Current modules:

| Module | Açıklama |
| ------ | -------- |
| `iam` (Yönetim) | Kullanıcı, rol, izin + denetim/hata kayıtları |
| `org` (Organizasyon) | Şubeler / lokasyonlar |
| `inventory` (Envanter) | Depo yönetimi + demirbaş/zimmet |
| `hr` (İnsan Kaynakları) | Personel, PDKS (vardiya/geofence), bordro |
| `stocktake` (Sayım) | Stok sayım oturumları → stok düzeltmeleri |
| `lookups` (Tanımlar) | Genel key/value tanım listeleri |
| `feedback` (Geri Bildirim) | Uygulama-içi istek/öneri/hata |
| `auth` · `files` · `settings` | Altyapı: giriş, dosya depolama, kullanıcı ayarları |

System endpoint: `GET /api/health`. Full inventory: [`docs/modules.md`](./docs/modules.md).

## Auth & RBAC

- **Local users** in PostgreSQL with bcrypt-hashed passwords. Login returns a
  short-lived **access token** and a rotating, revocable **refresh token** (JWT).
- **RBAC:** users ↔ roles ↔ permissions. Permissions are keyed
  `<module>.<resource>.<action>` (e.g. `iam.users.write`) and seeded as a
  catalog. The access token carries the caller's roles + permissions; routes are
  guarded with `@RequirePermissions(...)`.
- Token lifetimes and secrets are configured in `.env` (`JWT_*`).

## Get started

```bash
# Requires Node 20+, pnpm, and a local PostgreSQL (with the postgis extension available).
make env         # create .env from .env.example
make install     # install all workspace dependencies
make db-setup    # provision the kentos role + database + uuid-ossp/postgis (needs a superuser)
make run         # build shared + frontend, run the NestJS backend → http://localhost:5800
```

On first boot the backend seeds the permission catalog, the `admin`/`user` roles,
and an **admin** user from `SEED_ADMIN_*` in `.env` (default **`admin` /
`Admin123!`**). Sign in at `http://localhost:5800/login`.

## Develop

```bash
make run            # full app on one port (rebuild to see frontend changes)
make build          # shared + frontend + backend

# Fast loops (separate terminals):
make dev-shared     # recompile @kentos/shared on change (watch)
make dev-frontend   # Vite dev server with HMR (:5173)
make dev-backend    # NestJS API in watch mode (:5800)

# Mobile:
pnpm --filter @kentos/mobile start   # Expo (set EXPO_PUBLIC_API_BASE_URL in mobile/.env)
```

## Configuration

All backend + frontend settings live in the root **`.env`** (copy from
`.env.example`). Key variables: `DATABASE_URL`, `DB_MIGRATIONS_RUN`,
`JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET`, `JWT_ACCESS_TTL` / `JWT_REFRESH_TTL`,
`SEED_ADMIN_*`, and `VITE_API_BASE_URL`. Mobile uses `EXPO_PUBLIC_*` in
`mobile/.env`. See [`AGENTS.md`](./AGENTS.md) for the full system guide and
[`docs/auth.md`](./docs/auth.md) for the auth flow.

> The schema is managed by **TypeORM migrations** (`backend/src/migrations/`).
> Each module lives in its own PostgreSQL schema and all physical table/column
> names are **Turkish** (`@Entity({ schema, name })` + `@Column({ name })`; the
> code/DTO/API stays English — see [`docs/veritabani-sozlugu.md`](./docs/veritabani-sozlugu.md)).
> Pending migrations run on boot (`DB_MIGRATIONS_RUN=true`) and create the schemas
> + tables; the `uuid-ossp`/`postgis` extensions must be provisioned first
> (`make db-setup`). After changing an entity run `make migration-generate NAME=...`.

## Add an endpoint / module

Use the **`create-module`** skill (scaffolds the shared contract + NestJS backend +
React frontend + Expo mobile following the schema-per-module + Turkish-physical-names
convention), or by hand:

1. Add the DTO(s) + service interface + axios client in `shared/src/modules/<module>/`.
2. Create a NestJS module under `backend/src/modules/<module>/` (entities with a
   Turkish `@Entity({ schema, name })` + `@Column({ name })`, controller at
   `@Controller('<module>/<resource>')`), wired into `app.module.ts`; add the schema
   to the Init migration's `CREATE SCHEMA` bootstrap.
3. Consume it on the client via `api.<module>.<resource>.<method>()`.

See [`docs/modules.md`](./docs/modules.md) and [`docs/veritabani-sozlugu.md`](./docs/veritabani-sozlugu.md).

> The frontend design system (tokens, components, layout) is documented in
> [`DESIGN.md`](./DESIGN.md). Paths there are relative to `frontend/`.
