// A flattened "sellable/stockable unit" for the stock list. Each product
// contributes one row. Powers the inventory stock list grid.

export interface SellableUnitDto {
  /** Stable row id: the productId. */
  id: string
  productId: string
  /** SKU/code of the product. */
  code: string
  /** Display name (the product name). */
  label: string
  barcode: string
  unit: string
  categoryId: string | null
  categoryName: string | null
  type: string
  brand: string
  trackStock: boolean
  salePrice: number | null
  purchasePrice: number | null
  taxRate: number | null
  currency: string
  /** On-hand for this product. 0 when not tracked. */
  totalStock: number
  minQuantity: number
  isActive: boolean
  imageUrl: string
}
