import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

import type { ProductType } from '@kentos/shared'

// A product / stock item. `categoryId` links to a Category (whose `fieldDefs`
// describe the custom attributes); `attributes` (jsonb) holds those custom
// values. `unit` is a `birim` lookup key. Per-branch stock and packagings live
// in sibling tables.
@Entity({ schema: 'envanter', name: 'urunler' })
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index({ unique: true })
  @Column({ name: 'kod' })
  code!: string

  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'aciklama', default: '' })
  description!: string

  @Column({ name: 'barkod', default: '' })
  barcode!: string

  @Column({ name: 'marka', default: '' })
  brand!: string

  // Stockable goods vs services vs consumables.
  @Column({ name: 'tip', default: 'stockable' })
  type!: ProductType

  // Whether on-hand stock is tracked for this product.
  @Column({ name: 'stok_takibi', default: true })
  trackStock!: boolean

  @Index()
  @Column({ name: 'kategori_id', type: 'uuid', nullable: true })
  categoryId!: string | null

  // Unit of measure — a `birim` lookup key (e.g. "ADET").
  @Column({ name: 'birim', default: '' })
  unit!: string

  // Fiyatlandırma (double precision → JS numbers)
  @Column({ name: 'alis_fiyati', type: 'double precision', nullable: true })
  purchasePrice!: number | null

  @Column({ name: 'satis_fiyati', type: 'double precision', nullable: true })
  salePrice!: number | null

  @Column({ name: 'vergi_orani', type: 'double precision', nullable: true })
  taxRate!: number | null

  @Column({ name: 'para_birimi', default: 'TRY' })
  currency!: string

  // Stok
  @Column({ name: 'miktar', type: 'double precision', default: 0 })
  quantity!: number

  @Column({ name: 'min_miktar', type: 'double precision', default: 0 })
  minQuantity!: number

  // Unit weight (kg) — optional logistics field.
  @Column({ name: 'agirlik', type: 'double precision', nullable: true })
  weight!: number | null

  @Column({ name: 'gorsel_url', default: '' })
  imageUrl!: string

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  // Category-specific custom attribute values (keyed by CategoryFieldDef.key).
  @Column({ name: 'ozellikler', type: 'jsonb', default: () => "'{}'" })
  attributes!: Record<string, unknown>

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'guncelleme_tarihi' })
  updatedAt!: Date
}
