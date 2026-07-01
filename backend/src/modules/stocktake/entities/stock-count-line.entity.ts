import { Column, Entity, Index } from 'typeorm'

import type { CountLineStatus, CountReason } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'
import { decimalTransformer } from '../../../common/decimal.transformer'

// One countable unit of a stock-count: a product. Snapshots code/name/barcode/unit
// at creation so the line is stable even if the catalog changes. `expectedQty`
// is the system on-hand at session start; `countedQty` accumulates physical
// observations; `difference` is computed (counted − expected).
@Entity({ schema: 'sayim', name: 'sayim_satirlari' })
export class StockCountLine extends BaseEntity {
  @Index()
  @Column({ name: 'sayim_id', type: 'uuid' })
  countId!: string

  @Index()
  @Column({ name: 'urun_id', type: 'uuid' })
  productId!: string

  @Column({ name: 'kod', default: '' })
  code!: string

  @Column({ name: 'ad', default: '' })
  name!: string

  @Column({ name: 'barkod', default: '' })
  barcode!: string

  @Column({ name: 'birim', default: '' })
  unit!: string

  @Column('numeric', { name: 'beklenen_miktar', precision: 18, scale: 4, default: 0, transformer: decimalTransformer })
  expectedQty!: number

  @Column('numeric', { name: 'sayilan_miktar', precision: 18, scale: 4, default: 0, transformer: decimalTransformer })
  countedQty!: number

  @Column({ name: 'neden_kodu', type: 'varchar', nullable: true })
  reasonCode!: CountReason | null

  @Column({ name: 'durum', default: 'pending' })
  status!: CountLineStatus

  @Column({ name: 'yeniden_sayim_istendi', default: false })
  recountRequested!: boolean

  @Column({ name: 'sayan_id', type: 'uuid', nullable: true })
  counterId!: string | null

  @Column({ name: 'son_sayim_tarihi', type: 'timestamptz', nullable: true })
  lastCountedAt!: Date | null

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
