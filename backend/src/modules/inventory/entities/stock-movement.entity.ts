import { Column, Entity, Index } from 'typeorm'

import type { MovementDirection } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'
import { decimalTransformer } from '../../../common/decimal.transformer'

// Stok hareketi — a single in/out of stock for a (product, branch), recorded
// against a movement type. Adjusts on-hand ProductStock when created.
@Entity({ schema: 'envanter', name: 'stok_hareketleri' })
export class StockMovement extends BaseEntity {
  @Index()
  @Column({ name: 'urun_id', type: 'uuid' })
  productId!: string

  @Index()
  @Column({ name: 'sube_id', type: 'uuid', nullable: true })
  branchId!: string | null

  @Column({ name: 'hareket_tipi_id', type: 'uuid' })
  movementTypeId!: string

  @Column({ name: 'yon' })
  direction!: MovementDirection

  @Column('numeric', { name: 'miktar', precision: 18, scale: 4, default: 0, transformer: decimalTransformer })
  quantity!: number

  @Column({ name: 'birim', default: 'Adet' })
  unit!: string

  @Column({ name: 'tarih', type: 'date' })
  date!: string

  @Column({ name: 'aciklama', type: 'text', nullable: true })
  description!: string | null

  @Index()
  @Column({ name: 'kaynak_modul', type: 'varchar', nullable: true })
  sourceModule!: string | null

  @Column({ name: 'kaynak_id', type: 'uuid', nullable: true })
  sourceId!: string | null
}
