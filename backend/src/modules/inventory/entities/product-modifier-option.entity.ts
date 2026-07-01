import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'
import { decimalTransformer } from '../../../common/decimal.transformer'

// One option within a modifier group; `priceDelta` can be negative.
@Entity({ schema: 'envanter', name: 'secenekler' })
export class ProductModifierOption extends BaseEntity {
  @Index()
  @Column({ name: 'grup_id', type: 'uuid' })
  groupId!: string

  @Column({ name: 'ad' })
  name!: string

  @Column('numeric', { name: 'fiyat_farki', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  priceDelta!: number

  @Column({ name: 'varsayilan', default: false })
  isDefault!: boolean

  @Column({ name: 'sira', type: 'int', default: 0 })
  sortOrder!: number

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  // Optional stock consumption: choosing this option deducts `consumeQty` of the
  // linked stock product (e.g. "Ekstra ketçap" → 1 × Ketçap) when settling.
  @Column({ name: 'stok_urun_id', type: 'uuid', nullable: true })
  stockProductId!: string | null

  @Column('numeric', { name: 'tuketim_miktari', precision: 18, scale: 4, default: 1, transformer: decimalTransformer })
  consumeQty!: number

  @Column({ name: 'stok_dus', default: true })
  deductStock!: boolean

  @Column({ name: 'iade_edilebilir', default: true })
  returnable!: boolean
}
