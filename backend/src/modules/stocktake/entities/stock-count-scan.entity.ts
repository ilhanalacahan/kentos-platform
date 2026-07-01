import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'
import { decimalTransformer } from '../../../common/decimal.transformer'

// An immutable audit row: one counted observation (scan or manual entry) applied
// to a stock_count_line. The line's countedQty is the running sum of its scans.
@Entity({ schema: 'sayim', name: 'sayim_okutmalari' })
export class StockCountScan extends BaseEntity {
  @Index()
  @Column({ name: 'sayim_id', type: 'uuid' })
  countId!: string

  @Index()
  @Column({ name: 'satir_id', type: 'uuid' })
  lineId!: string

  @Column('numeric', { name: 'miktar', precision: 18, scale: 4, default: 0, transformer: decimalTransformer })
  qty!: number

  @Column({ name: 'okutan_id', type: 'uuid' })
  scannedById!: string
}
