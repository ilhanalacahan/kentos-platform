import type { AxiosInstance } from 'axios'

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
import type { IProductsService } from './products.service'

// Axios implementation → /api/inventory/products (+ nested sub-resources).
export class ProductsApiClient implements IProductsService {
  constructor(private readonly http: AxiosInstance) {}

  async list(categoryId?: string): Promise<ProductDto[]> {
    return (
      await this.http.get<ProductDto[]>('/inventory/products', {
        params: categoryId ? { categoryId } : undefined,
      })
    ).data
  }

  async get(id: string): Promise<ProductDto> {
    return (await this.http.get<ProductDto>(`/inventory/products/${id}`)).data
  }

  async create(input: CreateProductRequest): Promise<ProductDto> {
    return (await this.http.post<ProductDto>('/inventory/products', input)).data
  }

  async update(id: string, input: UpdateProductRequest): Promise<ProductDto> {
    return (
      await this.http.patch<ProductDto>(`/inventory/products/${id}`, input)
    ).data
  }

  async remove(id: string): Promise<void> {
    await this.http.delete(`/inventory/products/${id}`)
  }

  async sellable(categoryId?: string): Promise<SellableUnitDto[]> {
    return (
      await this.http.get<SellableUnitDto[]>('/inventory/products/sellable', {
        params: categoryId ? { categoryId } : undefined,
      })
    ).data
  }

  async byBarcode(code: string): Promise<BarcodeMatchDto> {
    return (
      await this.http.get<BarcodeMatchDto>(`/inventory/products/barcode/${encodeURIComponent(code)}`)
    ).data
  }

  // Packagings -------------------------------------------------------------
  async createPackaging(
    productId: string,
    input: CreateProductPackagingRequest,
  ): Promise<ProductPackagingDto> {
    return (
      await this.http.post<ProductPackagingDto>(
        `/inventory/products/${productId}/packagings`,
        input,
      )
    ).data
  }

  async updatePackaging(
    productId: string,
    packagingId: string,
    input: UpdateProductPackagingRequest,
  ): Promise<ProductPackagingDto> {
    return (
      await this.http.patch<ProductPackagingDto>(
        `/inventory/products/${productId}/packagings/${packagingId}`,
        input,
      )
    ).data
  }

  async removePackaging(productId: string, packagingId: string): Promise<void> {
    await this.http.delete(
      `/inventory/products/${productId}/packagings/${packagingId}`,
    )
  }

  // Per-branch stock -------------------------------------------------------
  async setStock(
    productId: string,
    input: UpsertProductStockRequest,
  ): Promise<ProductStockDto> {
    return (
      await this.http.put<ProductStockDto>(
        `/inventory/products/${productId}/stock`,
        input,
      )
    ).data
  }

  async removeStock(productId: string, stockId: string): Promise<void> {
    await this.http.delete(`/inventory/products/${productId}/stock/${stockId}`)
  }
}
