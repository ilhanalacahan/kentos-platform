import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

// A unit multiplier ("çarpan") of a Product — a sellable pack of N base units
// with its own barcode and price (e.g. a 6-pack of bottled water).
@Entity({ schema: 'envanter', name: 'urun_paketlemeleri' })
export class ProductPackaging {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index()
  @Column({ name: 'urun_id', type: 'uuid' })
  productId!: string

  @Column({ name: 'ad' })
  name!: string

  // Pack unit — a `birim` lookup key (e.g. "KOLI").
  @Column({ name: 'birim', default: '' })
  unit!: string

  // How many base units this pack contains (the multiplier, e.g. 6).
  @Column({ name: 'miktar', type: 'double precision', default: 1 })
  quantity!: number

  @Column({ name: 'barkod', default: '' })
  barcode!: string

  @Column({ name: 'satis_fiyati', type: 'double precision', nullable: true })
  salePrice!: number | null

  @Column({ name: 'alis_fiyati', type: 'double precision', nullable: true })
  purchasePrice!: number | null

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  @Column({ name: 'sira', type: 'int', default: 0 })
  sortOrder!: number

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'guncelleme_tarihi' })
  updatedAt!: Date
}
