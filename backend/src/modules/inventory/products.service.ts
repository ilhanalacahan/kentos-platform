import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { In, IsNull, Repository } from 'typeorm'

import type {
  BarcodeMatchDto,
  BranchSummary,
  CategorySummary,
  ProductBundleComponentDto,
  ProductDto,
  ProductPackagingDto,
  ProductStockDto,
  SellableUnitDto,
} from '@kentos/shared'

import { Branch } from '../org/entities/branch.entity'
import { Category } from './entities/category.entity'
import { Product } from './entities/product.entity'
import { ProductPackaging } from './entities/product-packaging.entity'
import { ProductStock } from './entities/product-stock.entity'
import { toCategorySummary } from './categories.service'
import type { CreateProductDto } from './dto/create-product.dto'
import type { UpdateProductDto } from './dto/update-product.dto'
import { ProductBundlesService } from './product-bundles.service'
import type {
  CreateProductPackagingDto,
  UpdateProductPackagingDto,
} from './dto/product-packaging.dto'
import type { UpsertProductStockDto } from './dto/product-stock.dto'

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly products: Repository<Product>,
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
    @InjectRepository(ProductPackaging)
    private readonly packagings: Repository<ProductPackaging>,
    @InjectRepository(ProductStock)
    private readonly stocks: Repository<ProductStock>,
    @InjectRepository(Branch) private readonly branches: Repository<Branch>,
    private readonly bundles: ProductBundlesService,
  ) {}

  // List — lightweight: embeds are empty, but `totalStock` is aggregated so the
  // table can show it.
  async list(categoryId?: string): Promise<ProductDto[]> {
    const rows = await this.products.find({
      where: categoryId ? { categoryId } : {},
      order: { name: 'ASC' },
    })
    if (rows.length === 0) return []
    const ids = rows.map((p) => p.id)
    const cats = await this.categoryMap(rows.map((p) => p.categoryId))

    const stockRows = await this.stocks.find({ where: { productId: In(ids) } })
    const stockByProduct = new Map<string, number>()
    for (const s of stockRows) {
      stockByProduct.set(s.productId, (stockByProduct.get(s.productId) ?? 0) + s.quantity)
    }

    const barcodesByProduct = new Map<string, Set<string>>()
    const addBarcode = (productId: string, code: string) => {
      if (!code) return
      const set = barcodesByProduct.get(productId) ?? new Set<string>()
      set.add(code)
      barcodesByProduct.set(productId, set)
    }
    for (const p of rows) addBarcode(p.id, p.barcode)

    const packagingRows = await this.packagings.find({
      where: { productId: In(ids) },
      select: { id: true, productId: true, barcode: true },
    })
    for (const pk of packagingRows) addBarcode(pk.productId, pk.barcode)

    return rows.map((p) =>
      toProductDto(p, p.categoryId ? cats.get(p.categoryId) ?? null : null, {
        totalStock: stockByProduct.has(p.id) ? stockByProduct.get(p.id)! : p.quantity,
        barcodes: [...(barcodesByProduct.get(p.id) ?? [])],
      }),
    )
  }

  // Detail — full embeds (packagings, stock, bundle components).
  async get(id: string): Promise<ProductDto> {
    const product = await this.findOrFail(id)
    const category = product.categoryId
      ? await this.categories.findOne({ where: { id: product.categoryId } })
      : null

    const [packagingRows, stockRows] = await Promise.all([
      this.packagings.find({
        where: { productId: id },
        order: { sortOrder: 'ASC', quantity: 'ASC' },
      }),
      this.stocks.find({ where: { productId: id } }),
    ])

    const packagings = packagingRows.map((pk) =>
      toPackagingDto(pk, product.salePrice),
    )

    const branchSummaries = await this.branchMap(stockRows.map((s) => s.branchId))
    const stock = stockRows.map((s) =>
      toStockDto(s, s.branchId ? branchSummaries.get(s.branchId) ?? null : null),
    )

    const bundleComponents = await this.bundles.getForProduct(id)

    const totalStock = stockRows.length
      ? stockRows.reduce((sum, s) => sum + s.quantity, 0)
      : product.quantity

    const barcodes = [
      ...new Set(
        [product.barcode, ...packagingRows.map((pk) => pk.barcode)].filter(Boolean),
      ),
    ]

    return toProductDto(product, category ? toCategorySummary(category) : null, {
      packagings,
      stock,
      bundleComponents,
      totalStock,
      barcodes,
    })
  }

  // Resolve a scanned barcode to a concrete unit (packaging > product).
  // Used by fast in-app scanning (e.g. the stocktake counter).
  async byBarcode(code: string): Promise<BarcodeMatchDto> {
    const c = (code ?? '').trim()
    if (!c) throw new NotFoundException('Barkod boş olamaz')

    const pack = await this.packagings.findOne({ where: { barcode: c } })
    if (pack) {
      const product = await this.products.findOne({ where: { id: pack.productId } })
      return {
        productId: pack.productId,
        packagingId: pack.id,
        packQty: pack.quantity,
        code: product?.code ?? pack.name,
        name: product ? `${product.name} (${pack.name})` : pack.name,
        unit: pack.unit || product?.unit || 'Adet',
        barcode: c,
      }
    }

    const product = await this.products.findOne({ where: { barcode: c } })
    if (product) {
      return {
        productId: product.id,
        packagingId: null,
        packQty: 1,
        code: product.code,
        name: product.name,
        unit: product.unit,
        barcode: c,
      }
    }
    throw new NotFoundException('Barkod bulunamadı')
  }

  // Sellable units for the stock list: one row per product.
  async sellable(categoryId?: string): Promise<SellableUnitDto[]> {
    const rows = await this.products.find({
      where: categoryId ? { categoryId } : {},
      order: { name: 'ASC' },
    })
    if (rows.length === 0) return []
    const ids = rows.map((p) => p.id)
    const cats = await this.categoryMap(rows.map((p) => p.categoryId))

    const stockRows = await this.stocks.find({ where: { productId: In(ids) } })
    const stockByProduct = new Map<string, number>()
    for (const s of stockRows) {
      stockByProduct.set(s.productId, (stockByProduct.get(s.productId) ?? 0) + s.quantity)
    }

    const out: SellableUnitDto[] = []
    for (const p of rows) {
      const cat = p.categoryId ? cats.get(p.categoryId) ?? null : null
      out.push({
        id: p.id,
        productId: p.id,
        code: p.code,
        label: p.name,
        barcode: p.barcode,
        unit: p.unit,
        categoryId: p.categoryId,
        categoryName: cat?.name ?? null,
        type: p.type,
        brand: p.brand,
        trackStock: p.trackStock,
        salePrice: p.salePrice,
        purchasePrice: p.purchasePrice,
        taxRate: p.taxRate,
        currency: p.currency,
        totalStock: stockByProduct.has(p.id) ? stockByProduct.get(p.id)! : p.quantity,
        minQuantity: p.minQuantity,
        isActive: p.isActive,
        imageUrl: p.imageUrl,
      })
    }
    return out
  }

  async create(dto: CreateProductDto): Promise<ProductDto> {
    const exists = await this.products.findOne({ where: { code: dto.code.trim() } })
    if (exists) throw new BadRequestException('Bu stok kodu zaten kullanımda')
    if (dto.categoryId) await this.requireCategory(dto.categoryId)

    const { code, name, attributes, categoryId, stocks, ...rest } = dto
    const product = this.products.create({
      ...rest,
      code: code.trim(),
      name: name.trim(),
      categoryId: categoryId ?? null,
      attributes: attributes ?? {},
    })
    const saved = await this.products.save(product)

    // Opening per-branch stock (one row per branch).
    if (stocks?.length) {
      for (const s of stocks) {
        if (!s || s.quantity == null) continue
        await this.stocks.save(
          this.stocks.create({ productId: saved.id, branchId: s.branchId ?? null, quantity: s.quantity }),
        )
      }
    }
    return this.get(saved.id)
  }

  async update(id: string, dto: UpdateProductDto): Promise<ProductDto> {
    const product = await this.findOrFail(id)
    if (dto.code && dto.code.trim() !== product.code) {
      const clash = await this.products.findOne({ where: { code: dto.code.trim() } })
      if (clash && clash.id !== id) {
        throw new BadRequestException('Bu stok kodu zaten kullanımda')
      }
    }
    if (dto.categoryId) await this.requireCategory(dto.categoryId)

    const { attributes, ...rest } = dto
    Object.assign(product, rest)
    if (dto.code !== undefined) product.code = dto.code.trim()
    if (dto.name !== undefined) product.name = dto.name.trim()
    if (dto.categoryId !== undefined) product.categoryId = dto.categoryId ?? null
    if (attributes !== undefined) product.attributes = attributes
    await this.products.save(product)
    return this.get(id)
  }

  async remove(id: string): Promise<void> {
    const product = await this.findOrFail(id)
    // Cascade — sibling tables have no DB-level FK (repo convention).
    await this.packagings.delete({ productId: id })
    await this.stocks.delete({ productId: id })
    await this.products.remove(product)
  }

  // --- Packagings --------------------------------------------------------
  async createPackaging(
    productId: string,
    dto: CreateProductPackagingDto,
  ): Promise<ProductPackagingDto> {
    const product = await this.findOrFail(productId)
    const pk = this.packagings.create({
      productId,
      name: dto.name.trim(),
      unit: dto.unit ?? '',
      quantity: dto.quantity,
      barcode: dto.barcode ?? '',
      salePrice: dto.salePrice ?? null,
      purchasePrice: dto.purchasePrice ?? null,
      isActive: dto.isActive ?? true,
      sortOrder: dto.sortOrder ?? 0,
    })
    const saved = await this.packagings.save(pk)
    return toPackagingDto(saved, product.salePrice)
  }

  async updatePackaging(
    productId: string,
    packagingId: string,
    dto: UpdateProductPackagingDto,
  ): Promise<ProductPackagingDto> {
    const product = await this.findOrFail(productId)
    const pk = await this.requirePackaging(productId, packagingId)
    if (dto.name !== undefined) pk.name = dto.name.trim()
    if (dto.unit !== undefined) pk.unit = dto.unit
    if (dto.quantity !== undefined) pk.quantity = dto.quantity
    if (dto.barcode !== undefined) pk.barcode = dto.barcode
    if (dto.salePrice !== undefined) pk.salePrice = dto.salePrice ?? null
    if (dto.purchasePrice !== undefined) pk.purchasePrice = dto.purchasePrice ?? null
    if (dto.isActive !== undefined) pk.isActive = dto.isActive
    if (dto.sortOrder !== undefined) pk.sortOrder = dto.sortOrder
    const saved = await this.packagings.save(pk)
    return toPackagingDto(saved, product.salePrice)
  }

  async removePackaging(productId: string, packagingId: string): Promise<void> {
    await this.requirePackaging(productId, packagingId)
    await this.packagings.delete({ id: packagingId })
  }

  // --- Per-branch stock --------------------------------------------------
  async setStock(
    productId: string,
    dto: UpsertProductStockDto,
  ): Promise<ProductStockDto> {
    await this.findOrFail(productId)
    const branchId = dto.branchId ?? null
    let branch: Branch | null = null
    if (branchId) {
      branch = await this.branches.findOne({ where: { id: branchId } })
      if (!branch) throw new BadRequestException('Geçersiz şube')
    }

    // One row per (product, branch) — find-or-create, then set absolute.
    // NULLs need IsNull() in TypeORM where-clauses.
    let row = await this.stocks.findOne({
      where: {
        productId,
        branchId: branchId ?? IsNull(),
      },
    })
    if (!row) {
      row = this.stocks.create({ productId, branchId, quantity: dto.quantity })
    } else {
      row.quantity = dto.quantity
    }
    const saved = await this.stocks.save(row)

    return toStockDto(saved, branch ? toBranchSummary(branch) : null)
  }

  async removeStock(productId: string, stockId: string): Promise<void> {
    const row = await this.stocks.findOne({ where: { id: stockId, productId } })
    if (!row) throw new NotFoundException('Stok kaydı bulunamadı')
    await this.stocks.delete({ id: stockId })
  }

  // --- Helpers -----------------------------------------------------------
  private async findOrFail(id: string): Promise<Product> {
    const product = await this.products.findOne({ where: { id } })
    if (!product) throw new NotFoundException('Ürün bulunamadı')
    return product
  }

  private async requireCategory(id: string): Promise<void> {
    const exists = await this.categories.findOne({ where: { id }, select: { id: true } })
    if (!exists) throw new BadRequestException('Geçersiz kategori')
  }

  private async requirePackaging(
    productId: string,
    packagingId: string,
  ): Promise<ProductPackaging> {
    const pk = await this.packagings.findOne({ where: { id: packagingId, productId } })
    if (!pk) throw new NotFoundException('Paket bulunamadı')
    return pk
  }

  private async categoryMap(
    ids: Array<string | null>,
  ): Promise<Map<string, CategorySummary>> {
    const unique = [...new Set(ids.filter((x): x is string => !!x))]
    const map = new Map<string, CategorySummary>()
    if (unique.length === 0) return map
    const cats = await this.categories.find({ where: { id: In(unique) } })
    for (const c of cats) map.set(c.id, toCategorySummary(c))
    return map
  }

  private async branchMap(
    ids: Array<string | null>,
  ): Promise<Map<string, BranchSummary>> {
    const unique = [...new Set(ids.filter((x): x is string => !!x))]
    const map = new Map<string, BranchSummary>()
    if (unique.length === 0) return map
    const rows = await this.branches.find({ where: { id: In(unique) } })
    for (const b of rows) map.set(b.id, toBranchSummary(b))
    return map
  }
}

// --- Pure mappers / pricing rules ----------------------------------------

// Resolved pack price: explicit override, else quantity × base unit price.
function effectivePackagingPrice(
  pk: ProductPackaging,
  baseUnitPrice: number | null,
): number | null {
  if (pk.salePrice != null) return pk.salePrice
  if (baseUnitPrice == null) return null
  return baseUnitPrice * pk.quantity
}

export function toPackagingDto(
  pk: ProductPackaging,
  baseUnitPrice: number | null,
): ProductPackagingDto {
  return {
    id: pk.id,
    productId: pk.productId,
    name: pk.name,
    unit: pk.unit,
    quantity: pk.quantity,
    barcode: pk.barcode,
    salePrice: pk.salePrice,
    purchasePrice: pk.purchasePrice,
    effectiveSalePrice: effectivePackagingPrice(pk, baseUnitPrice),
    isActive: pk.isActive,
    sortOrder: pk.sortOrder,
    createdAt: pk.createdAt.toISOString(),
    updatedAt: pk.updatedAt.toISOString(),
  }
}

export function toStockDto(
  s: ProductStock,
  branch: BranchSummary | null,
): ProductStockDto {
  return {
    id: s.id,
    productId: s.productId,
    branchId: s.branchId,
    branch,
    quantity: s.quantity,
    createdAt: s.createdAt.toISOString(),
    updatedAt: s.updatedAt.toISOString(),
  }
}

function toBranchSummary(b: Branch): BranchSummary {
  return { id: b.id, code: b.code, name: b.name, city: b.city }
}

export function toProductDto(
  p: Product,
  category: CategorySummary | null,
  opts?: {
    packagings?: ProductPackagingDto[]
    stock?: ProductStockDto[]
    bundleComponents?: ProductBundleComponentDto[]
    totalStock?: number
    barcodes?: string[]
  },
): ProductDto {
  return {
    id: p.id,
    code: p.code,
    name: p.name,
    description: p.description,
    barcode: p.barcode,
    barcodes: opts?.barcodes ?? (p.barcode ? [p.barcode] : []),
    brand: p.brand,
    type: p.type,
    trackStock: p.trackStock,
    categoryId: p.categoryId,
    category,
    unit: p.unit,
    purchasePrice: p.purchasePrice,
    salePrice: p.salePrice,
    taxRate: p.taxRate,
    currency: p.currency,
    quantity: p.quantity,
    minQuantity: p.minQuantity,
    totalStock: opts?.totalStock ?? p.quantity,
    weight: p.weight,
    imageUrl: p.imageUrl,
    isActive: p.isActive,
    attributes: p.attributes ?? {},
    packagings: opts?.packagings ?? [],
    stock: opts?.stock ?? [],
    bundleComponents: opts?.bundleComponents ?? [],
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }
}
