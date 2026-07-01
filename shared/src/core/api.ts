import type { AxiosInstance } from 'axios'

import { AuthApiClient } from '../modules/auth/auth.client'
import type { IAuthService } from '../modules/auth/auth.service'
import { UsersApiClient } from '../modules/iam/users.client'
import type { IUsersService } from '../modules/iam/users.service'
import { RolesApiClient } from '../modules/iam/roles.client'
import type { IRolesService } from '../modules/iam/roles.service'
import { PermissionsApiClient } from '../modules/iam/permissions.client'
import type { IPermissionsService } from '../modules/iam/permissions.service'
import { AuditLogsApiClient } from '../modules/iam/audit-logs.client'
import type { IAuditLogsService } from '../modules/iam/audit-logs.service'
import { ErrorLogsApiClient } from '../modules/iam/error-logs.client'
import type { IErrorLogsService } from '../modules/iam/error-logs.service'
import { BranchesApiClient } from '../modules/org/branches.client'
import type { IBranchesService } from '../modules/org/branches.service'
import { LookupsApiClient } from '../modules/lookups/lookups.client'
import type { ILookupsService } from '../modules/lookups/lookups.service'
import { FilesApiClient } from '../modules/files/files.client'
import type { IFilesService } from '../modules/files/files.service'
import { SettingsApiClient } from '../modules/settings/settings.client'
import type { ISettingsService } from '../modules/settings/settings.service'
import { CategoriesApiClient } from '../modules/inventory/categories.client'
import type { ICategoriesService } from '../modules/inventory/categories.service'
import { ProductsApiClient } from '../modules/inventory/products.client'
import type { IProductsService } from '../modules/inventory/products.service'
import { ProductModifiersApiClient } from '../modules/inventory/product-modifiers.client'
import type { IProductModifiersService } from '../modules/inventory/product-modifiers.service'
import { ProductBundlesApiClient } from '../modules/inventory/product-bundles.client'
import type { IProductBundlesService } from '../modules/inventory/product-bundles.service'
import { StockMovementTypesApiClient } from '../modules/inventory/stock-movement-types.client'
import type { IStockMovementTypesService } from '../modules/inventory/stock-movement-types.service'
import { StockMovementsApiClient } from '../modules/inventory/stock-movements.client'
import type { IStockMovementsService } from '../modules/inventory/stock-movements.service'
import { AssetsApiClient } from '../modules/inventory/assets.client'
import type { IAssetsService } from '../modules/inventory/assets.service'
import { AssetAssignmentsApiClient } from '../modules/inventory/asset-assignments.client'
import type { IAssetAssignmentsService } from '../modules/inventory/asset-assignments.service'
import { AssetTransfersApiClient } from '../modules/inventory/asset-transfers.client'
import type { IAssetTransfersService } from '../modules/inventory/asset-transfers.service'
import { AssetMaintenanceApiClient } from '../modules/inventory/asset-maintenance.client'
import type { IAssetMaintenanceService } from '../modules/inventory/asset-maintenance.service'
import { AssetVehicleLogsApiClient } from '../modules/inventory/asset-vehicle-logs.client'
import type { IAssetVehicleLogsService } from '../modules/inventory/asset-vehicle-logs.service'
import { HealthApiClient } from '../modules/health/health.client'
import type { IHealthService } from '../modules/health/health.service'
import { FeedbackApiClient } from '../modules/feedback/feedback.client'
import type { IFeedbackService } from '../modules/feedback/feedback.service'
import {
  EmployeesApiClient,
  LeaveTypesApiClient,
  LeaveRequestsApiClient,
  TimesheetsApiClient,
  PayrollApiClient,
  PayrollParamsApiClient,
  ShiftsApiClient,
  ShiftRotationsApiClient,
  ShiftScheduleApiClient,
  CheckinAreasApiClient,
  AttendanceApiClient,
  CardSourcesApiClient,
} from '../modules/hr/hr.client'
import type {
  IEmployeesService,
  ILeaveTypesService,
  ILeaveRequestsService,
  ITimesheetsService,
  IPayrollService,
  IPayrollParamsService,
  IShiftsService,
  IShiftRotationsService,
  IShiftScheduleService,
  ICheckinAreasService,
  IAttendanceService,
  ICardSourcesService,
} from '../modules/hr/hr.service'
import { StocktakeApiClient } from '../modules/stocktake/stocktake.client'
import type { IStocktakeService } from '../modules/stocktake/stocktake.service'
import { createHttpClient, type HttpClientConfig } from './http'

// Resources are grouped by module — `api.<module>.<resource>` — mirroring the
// `/api/<module>/<resource>` routes. A module with a single service (auth,
// health) is exposed directly; a module with multiple resources (iam) groups
// them. This keeps resource names from colliding as modules grow.
export interface IamApi {
  users: IUsersService
  roles: IRolesService
  permissions: IPermissionsService
  auditLogs: IAuditLogsService
  errorLogs: IErrorLogsService
}

export interface OrgApi {
  branches: IBranchesService
}

export interface InventoryApi {
  categories: ICategoriesService
  products: IProductsService
  modifiers: IProductModifiersService
  bundles: IProductBundlesService
  movementTypes: IStockMovementTypesService
  stockMovements: IStockMovementsService
  /** Demirbaş (fixed assets) registry. */
  assets: IAssetsService
  /** Zimmet (custody) ledger + operations. */
  assetAssignments: IAssetAssignmentsService
  /** Zimmet devri (barcode handshake transfers). */
  assetTransfers: IAssetTransfersService
  /** Bakım/Onarım ledger. */
  assetMaintenance: IAssetMaintenanceService
  /** Araç KM & Yakıt ledger. */
  assetVehicleLogs: IAssetVehicleLogsService
}

export interface HrApi {
  employees: IEmployeesService
  leaveTypes: ILeaveTypesService
  leaveRequests: ILeaveRequestsService
  timesheets: ITimesheetsService
  payroll: IPayrollService
  params: IPayrollParamsService
  /** PDKS: vardiya tanımları. */
  shifts: IShiftsService
  /** PDKS: vardiya rotasyon/döngü şablonları. */
  shiftRotations: IShiftRotationsService
  /** PDKS: personele vardiya ataması + materialize takvim. */
  shiftSchedule: IShiftScheduleService
  /** PDKS: geofence giriş alanları. */
  checkinAreas: ICheckinAreasService
  /** PDKS: giriş/çıkış kayıtları (mobil + kart + manuel). */
  attendance: IAttendanceService
  /** PDKS: kartlı geçiş kaynakları + personel kartları. */
  cardSources: ICardSourcesService
}

// KentosApi bundles every module's service client behind its interface.
// Consumers depend on these interfaces, not the concrete axios classes. Add new
// modules here (a new top-level key, or grouped like `iam`).
export interface KentosApi {
  auth: IAuthService
  iam: IamApi
  org: OrgApi
  inventory: InventoryApi
  /** In-app feedback (istek/talep/öneri/hata) with annotated screenshots. */
  feedback: IFeedbackService
  /** İK & Bordro: personel, izin, puantaj, bordro (Türkiye payroll). */
  hr: HrApi
  /** Stok/Envanter Sayımı (stocktake): count sessions → posted stock adjustments. */
  stocktake: IStocktakeService
  /** Generic key/value reference-data lists. */
  lookups: ILookupsService
  /** Generic file uploads/attachments (images + files for any entity). */
  files: IFilesService
  /** Per-user settings store (UI prefs, data-grid state, …). */
  settings: ISettingsService
  health: IHealthService
  /** The underlying axios instance, for app-specific calls. */
  http: AxiosInstance
}

export type KentosApiConfig = HttpClientConfig

// createKentosApi wires the axios http client and every module's service
// client into a single, typed API object. This is the one entry point apps call
// — the web frontend and the mobile app each pass their own platform config.
export function createKentosApi(
  config: KentosApiConfig = {},
): KentosApi {
  const http = createHttpClient(config)
  return {
    http,
    auth: new AuthApiClient(http),
    iam: {
      users: new UsersApiClient(http),
      roles: new RolesApiClient(http),
      permissions: new PermissionsApiClient(http),
      auditLogs: new AuditLogsApiClient(http),
      errorLogs: new ErrorLogsApiClient(http),
    },
    org: {
      branches: new BranchesApiClient(http),
    },
    inventory: {
      categories: new CategoriesApiClient(http),
      products: new ProductsApiClient(http),
      modifiers: new ProductModifiersApiClient(http),
      bundles: new ProductBundlesApiClient(http),
      movementTypes: new StockMovementTypesApiClient(http),
      stockMovements: new StockMovementsApiClient(http),
      assets: new AssetsApiClient(http),
      assetAssignments: new AssetAssignmentsApiClient(http),
      assetTransfers: new AssetTransfersApiClient(http),
      assetMaintenance: new AssetMaintenanceApiClient(http),
      assetVehicleLogs: new AssetVehicleLogsApiClient(http),
    },
    feedback: new FeedbackApiClient(http),
    hr: {
      employees: new EmployeesApiClient(http),
      leaveTypes: new LeaveTypesApiClient(http),
      leaveRequests: new LeaveRequestsApiClient(http),
      timesheets: new TimesheetsApiClient(http),
      payroll: new PayrollApiClient(http),
      params: new PayrollParamsApiClient(http),
      shifts: new ShiftsApiClient(http),
      shiftRotations: new ShiftRotationsApiClient(http),
      shiftSchedule: new ShiftScheduleApiClient(http),
      checkinAreas: new CheckinAreasApiClient(http),
      attendance: new AttendanceApiClient(http),
      cardSources: new CardSourcesApiClient(http),
    },
    stocktake: new StocktakeApiClient(http),
    lookups: new LookupsApiClient(http),
    files: new FilesApiClient(http),
    settings: new SettingsApiClient(http),
    health: new HealthApiClient(http),
  }
}
