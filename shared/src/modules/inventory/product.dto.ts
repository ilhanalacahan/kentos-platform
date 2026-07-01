// Inventory products. A product is a catalog item. It reuses the org `branches`
// as stock locations. Modelled after Odoo / ERPNext: packagings (unit
// multipliers) and per-location stock.

import type { CategorySummary } from './category.dto'
import type { ProductPackagingDto } from './product-packaging.dto'
import type { ProductStockDto } from './product-stock.dto'
import type { ProductBundleComponentDto } from './product-bundle.dto'

// Stockable goods vs services vs consumables (no stock tracking).
export type ProductType = 'stockable' | 'service' | 'consumable'

export const PRODUCT_TYPES: ProductType[] = ['stockable', 'service', 'consumable']

export interface ProductDto {
  id: string
  /** Stock keeping unit — unique. */
  code: string
  name: string
  description: string
  /** Primary barcode. Packs add their own. */
  barcode: string
  /** Every barcode for this product (primary + packagings), deduped.
   *  Populated on both list and detail so search can match sub-barcodes. */
  barcodes: string[]
  brand: string

  type: ProductType
  /** Whether on-hand stock is tracked for this product. */
  trackStock: boolean

  categoryId: string | null
  category: CategorySummary | null

  /** Base unit of measure — a `birim` lookup key (e.g. "ADET"). */
  unit: string

  // Fiyatlandırma (base prices; packs may override)
  purchasePrice: number | null
  salePrice: number | null
  taxRate: number | null
  currency: string

  // Stok — `quantity` is the general/fallback on-hand; `stock[]` holds the
  // per-branch breakdown. `totalStock` = sum of `stock[]` if any, else `quantity`.
  quantity: number
  minQuantity: number
  totalStock: number

  weight: number | null
  imageUrl: string
  isActive: boolean

  /** Category-specific custom attribute values (keyed by CategoryFieldDef.key). */
  attributes: Record<string, unknown>

  // Embedded sub-resources — populated on GET /:id (empty on the list endpoint).
  packagings: ProductPackagingDto[]
  stock: ProductStockDto[]
  /** POS bundle components handed out with this product (populated on GET /:id).
   *  The POS cart previews these as separate child lines. */
  bundleComponents: ProductBundleComponentDto[]

  createdAt: string
  updatedAt: string
}

export interface CreateProductRequest {
  code: string
  name: string
  description?: string
  barcode?: string
  brand?: string
  type?: ProductType
  trackStock?: boolean
  categoryId?: string | null
  unit?: string
  purchasePrice?: number | null
  salePrice?: number | null
  taxRate?: number | null
  currency?: string
  quantity?: number
  minQuantity?: number
  weight?: number | null
  imageUrl?: string
  isActive?: boolean
  attributes?: Record<string, unknown>
  /** Optional per-branch opening stock (branchId null = genel). */
  stocks?: { branchId: string | null; quantity: number }[]
}

export type UpdateProductRequest = Partial<CreateProductRequest>
