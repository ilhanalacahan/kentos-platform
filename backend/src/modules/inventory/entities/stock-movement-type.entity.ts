import { Column, Entity } from 'typeorm'

import type { MovementDirection } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Stok hareket tipi — user-definable, unlimited. Each is a GİRİŞ (in) or ÇIKIŞ (out).
@Entity({ schema: 'envanter', name: 'stok_hareket_tipleri' })
export class StockMovementType extends BaseEntity {
  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'yon' })
  direction!: MovementDirection

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  /** Seeded type used by automatic postings (invoice etc.); not user-deletable. */
  @Column({ name: 'sistem', default: false })
  isSystem!: boolean
}
