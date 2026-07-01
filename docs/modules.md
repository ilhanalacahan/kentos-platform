# Modules

Kentos is organized into **feature modules**. Each module groups related
resources and is mounted under a stable URL prefix.

## Convention

- **API:** every endpoint is `/api/<module>/<resource>`.
- **Backend:** a module lives at `backend/src/modules/<module>/` as a NestJS
  module (controllers, services, entities, dto), wired into `app.module.ts`. A
  controller is declared `@Controller('<module>/<resource>')`.
- **Contracts:** the module's DTOs, service interface, and axios client live in
  `shared/src/modules/<module>/` (`@kentos/shared`) so the web and mobile clients
  call it the same way (`api.<module>.<resource>.<method>()`).
- **Database:** every module owns a dedicated **PostgreSQL schema** (so table
  names carry **no module prefix**). All physical table/column names are
  **Turkish**, applied with `@Entity({ schema, name })` + `@Column({ name })`
  overrides. TypeScript entity properties, DTO fields, the API contract and the
  UI stay **English/camelCase** — only the physical DB layer is Turkish. See
  [`veritabani-sozlugu.md`](veritabani-sozlugu.md) for the schema map + glossary.

## Current modules

| Module | Şema | Açıklama | Örnek uçlar |
| ------ | ---- | -------- | ----------- |
| `iam` (Yönetim) | `yonetim` | Kullanıcı, rol, izin + denetim/hata kayıtları | `/api/iam/users` · `/api/iam/roles` · `/api/iam/permissions` |
| `org` (Organizasyon) | `organizasyon` | Şubeler / lokasyonlar | `/api/org/branches` |
| `inventory` (Envanter) | `envanter` | Depo yönetimi (ürün/kategori/stok/hareket) + demirbaş/zimmet | `/api/inventory/products` · `/api/inventory/assets` |
| `hr` (İnsan Kaynakları) | `insan_kaynaklari` | Personel, PDKS (vardiya/geofence), bordro | `/api/hr/employees` · `/api/hr/attendance` · `/api/hr/payroll/runs` |
| `stocktake` (Sayım) | `sayim` | Stok sayım oturumları → stok düzeltmeleri | `/api/stocktake/counts` |
| `lookups` (Tanımlar) | `tanimlar` | Genel key/value tanım listeleri | `/api/lookups/lists` · `/api/lookups/items` |
| `feedback` (Geri Bildirim) | `geri_bildirim` | Uygulama-içi istek/öneri/hata + ekran görüntüsü | `/api/feedback` |
| `auth` (altyapı) | `yonetim` | Yerel JWT giriş/yenileme/çıkış | `/api/auth/login` |
| `files` (altyapı) | `dosya` | Genel dosya/görsel yükleme (her varlık için) | `/api/files` |
| `settings` (altyapı) | `ayarlar` | Kullanıcı bazlı UI tercihleri | `/api/settings` |

Web'de ayrıca `genel` modülü (gösterge paneli kabuğu) vardır — kendi API'si yoktur.
System endpoint (not a module): `GET /api/health`.

## Adding a module

Use the **`create-module`** skill — it scaffolds every layer consistently
(shared contract + NestJS backend + React frontend + Expo mobile) following the
schema-per-module + Turkish-physical-names convention above. Manually, in short:

1. **Contracts** in `shared/src/modules/<module>/`: `*.dto.ts`, `*.service.ts`,
   `*.client.ts`, `index.ts`; export from `shared/src/index.ts` and register the
   client in `createKentosApi()` (`shared/src/core/api.ts`). Rebuild shared
   (`make build-shared`).
2. **Backend** in `backend/src/modules/<module>/`: entities with
   `@Entity({ schema: '<sema>', name: '<turkce_tablo>' })` + `@Column({ name })`
   (see [`veritabani-sozlugu.md`](veritabani-sozlugu.md)), service(s), and a
   controller `@Controller('<module>/<resource>')`. Protect routes with
   `@RequirePermissions('<module>.<resource>.<action>')` and declare those keys
   in the module's `*.permissions.ts` (aggregated in
   `backend/src/permissions.catalog.ts`) so they seed and get granted to `admin`.
   Import the module in `app.module.ts`. Add the schema to the Init migration's
   `CREATE SCHEMA` bootstrap (or a new migration).
3. **Frontend/mobile**: call `api.<module>.<resource>.<method>()`; gate UI with
   `useAuth().hasPermission(...)`; register the module config in the left-rail /
   tab registry.

## Ports & configuration

The backend listens on **`:5800`** by default. All settings come from the root
**`.env`** (see [`../AGENTS.md`](../AGENTS.md)). First-time DB provisioning:
`make db-setup` (creates the `kentos` role/db + `uuid-ossp`/`postgis` extensions
as a superuser), then `make run`.
