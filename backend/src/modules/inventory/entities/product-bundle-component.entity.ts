import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'
import { decimalTransformer } from '../../../common/decimal.transformer'

// A product handed out together with a parent product at POS (e.g. a pizza
// comes with 2 ketchups). Auto-added as a separate order line when the parent is
// sold. Can be free or priced, optionally deduct stock, optionally returnable.
@Entity({ schema: 'envanter', name: 'urun_paket_bilesenleri' })
export class ProductBundleComponent extends BaseEntity {
  @Index()
  @Column({ name: 'urun_id', type: 'uuid' })
  productId!: string

  @Column({ name: 'bilesen_urun_id', type: 'uuid' })
  componentProductId!: string

  @Column('numeric', { name: 'miktar', precision: 18, scale: 4, default: 1, transformer: decimalTransformer })
  qty!: number

  @Column({ name: 'ucretsiz', default: true })
  isFree!: boolean

  @Column('numeric', { name: 'birim_fiyat', precision: 18, scale: 2, nullable: true, transformer: decimalTransformer })
  unitPrice!: number | null

  @Column({ name: 'stok_dus', default: true })
  deductStock!: boolean

  @Column({ name: 'iade_edilebilir', default: true })
  returnable!: boolean

  @Column({ name: 'sira', type: 'int', default: 0 })
  sortOrder!: number
}
