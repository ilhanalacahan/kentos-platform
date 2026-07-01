// Per-branch stock — on-hand quantity of a product at a branch. Reuses the org
// `branches` as stock locations (ERPNext Bin / Odoo stock.quant). `branchId`
// null = general/unassigned stock.

import type { BranchSummary } from '../org/branch.dto'

export interface ProductStockDto {
  id: string
  productId: string
  branchId: string | null
  branch: BranchSummary | null
  quantity: number
  createdAt: string
  updatedAt: string
}

// Set the absolute on-hand quantity for one (branch?) cell.
export interface UpsertProductStockRequest {
  branchId?: string | null
  quantity: number
}
