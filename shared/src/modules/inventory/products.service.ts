import type {
  CreateProductRequest,
  ProductDto,
  UpdateProductRequest,
} from './product.dto'
import type { SellableUnitDto } from './product-sellable.dto'
import type { BarcodeMatchDto } from './product-barcode.dto'
import type {
  CreateProductPackagingRequest,
  ProductPackagingDto,
  UpdateProductPackagingRequest,
} from './product-packaging.dto'
import type {
  ProductStockDto,
  UpsertProductStockRequest,
} from './product-stock.dto'

// Contract for the inventory products resource (/api/inventory/products) and its
// nested sub-resources (packagings, stock).
export interface IProductsService {
  list(categoryId?: string): Promise<ProductDto[]>
  get(id: string): Promise<ProductDto>
  create(input: CreateProductRequest): Promise<ProductDto>
  update(id: string, input: UpdateProductRequest): Promise<ProductDto>
  remove(id: string): Promise<void>

  /** Flattened sellable units — one per product. Powers the stock list. */
  sellable(categoryId?: string): Promise<SellableUnitDto[]>
  /** Resolve a scanned barcode to a product/packaging (404 if unknown). */
  byBarcode(code: string): Promise<BarcodeMatchDto>

  // Packagings (unit multipliers) — /:id/packagings
  createPackaging(
    productId: string,
    input: CreateProductPackagingRequest,
  ): Promise<ProductPackagingDto>
  updatePackaging(
    productId: string,
    packagingId: string,
    input: UpdateProductPackagingRequest,
  ): Promise<ProductPackagingDto>
  removePackaging(productId: string, packagingId: string): Promise<void>

  // Per-branch stock — /:id/stock
  setStock(
    productId: string,
    input: UpsertProductStockRequest,
  ): Promise<ProductStockDto>
  removeStock(productId: string, stockId: string): Promise<void>
}
