import { Column, Entity } from 'typeorm'

import type { ModifierSelectionType } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Reusable POS modifier group (e.g. "Ekstra Soslar") attachable to many products.
@Entity({ schema: 'envanter', name: 'secenek_gruplari' })
export class ProductModifierGroup extends BaseEntity {
  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'secim_tipi', default: 'single' })
  selectionType!: ModifierSelectionType

  @Column({ name: 'zorunlu', default: false })
  required!: boolean

  @Column({ name: 'min_secim', type: 'int', default: 0 })
  minSelect!: number

  @Column({ name: 'max_secim', type: 'int', nullable: true })
  maxSelect!: number | null

  @Column({ name: 'sira', type: 'int', default: 0 })
  sortOrder!: number

  @Column({ name: 'aktif', default: true })
  isActive!: boolean
}
