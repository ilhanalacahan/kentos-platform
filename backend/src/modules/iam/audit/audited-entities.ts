// Configuration for the audit subscriber.

// Entities NEVER audited (would recurse or are pure infra/noise).
export const IGNORED_AUDIT_ENTITIES = new Set<string>([
  'AuditLog',
  'ErrorLog',
  'RefreshToken',
  // Per-user UI prefs / grid state — high-churn noise, not business data.
  'UserSetting',
  // PDKS high-volume rows — check-in/out events + materialized shift-day grid +
  // area assignment join would flood the audit log.
  'AttendanceRecord',
  'EmployeeShiftDay',
  'EmployeeCheckinArea',
])

// Column names whose values are redacted in the recorded diff.
export const REDACTED_AUDIT_FIELDS = new Set<string>([
  'passwordHash',
  'password',
  'token',
  'secret',
  'apiKey',
])

// Updates that touch ONLY these columns are skipped (bookkeeping, not a
// meaningful business change) — e.g. the lastLoginAt bump on every login.
export const NOISE_AUDIT_FIELDS = new Set<string>(['lastLoginAt'])

// Maps an entity class name to its owning app module key. Add new modules' audited
// entities here so their audit/error rows are labelled with the right module.
export const ENTITY_MODULE_MAP: Record<string, string> = {
  User: 'iam',
  Role: 'iam',
  Permission: 'iam',
  Branch: 'org',
  LookupItem: 'lookups',
  Category: 'inventory',
  Product: 'inventory',
  ProductPackaging: 'inventory',
  ProductStock: 'inventory',
  StockMovement: 'inventory',
  StockMovementType: 'inventory',
  ProductModifierGroup: 'inventory',
  ProductModifierOption: 'inventory',
  ProductModifierLink: 'inventory',
  Asset: 'inventory',
  AssetAssignment: 'inventory',
  AssetTransfer: 'inventory',
  AssetMaintenance: 'inventory',
  AssetVehicleLog: 'inventory',
  FileEntity: 'files',
  // PDKS (İK) audited entities
  Shift: 'hr',
  ShiftRotation: 'hr',
  EmployeeShift: 'hr',
  CheckinArea: 'hr',
  CardSource: 'hr',
  EmployeeCard: 'hr',
}

export function moduleForEntity(entityName: string): string | null {
  return ENTITY_MODULE_MAP[entityName] ?? null
}
