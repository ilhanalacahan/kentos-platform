import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'

// M:N link of a modifier group to a product (one group reused on many products).
@Entity({ schema: 'envanter', name: 'urun_secenek_baglantilari' })
@Index(['productId', 'groupId'], { unique: true })
export class ProductModifierLink extends BaseEntity {
  @Index()
  @Column({ name: 'urun_id', type: 'uuid' })
  productId!: string

  @Index()
  @Column({ name: 'grup_id', type: 'uuid' })
  groupId!: string

  @Column({ name: 'sira', type: 'int', default: 0 })
  sortOrder!: number
}
