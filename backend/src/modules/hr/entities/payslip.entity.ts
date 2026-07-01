import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'
import { decimalTransformer } from '../../../common/decimal.transformer'

// Bordro fişi (maaş pusulası) — the full computed breakdown for one employee in a
// run. Numbers mirror the engine's PayslipBreakdown to the kuruş.
@Entity({ schema: 'insan_kaynaklari', name: 'bordrolar' })
export class Payslip extends BaseEntity {
  @Index()
  @Column({ name: 'donem_id', type: 'uuid' })
  runId!: string

  @Index()
  @Column({ name: 'personel_id', type: 'uuid' })
  employeeId!: string

  @Column({ name: 'yil', type: 'int' })
  year!: number

  @Column({ name: 'ay', type: 'int' })
  month!: number

  @Column('numeric', { name: 'gun_sayisi', precision: 5, scale: 1, default: 30, transformer: decimalTransformer })
  days!: number

  @Column('numeric', { name: 'brut', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  brut!: number

  @Column('numeric', { name: 'sgk_matrah', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  sgkMatrah!: number

  @Column('numeric', { name: 'sgk_isci', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  sgkIsci!: number

  @Column('numeric', { name: 'issizlik_isci', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  issizlikIsci!: number

  @Column('numeric', { name: 'gv_matrah', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  gvMatrah!: number

  @Column('numeric', { name: 'kumulatif_matrah_once', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  kumulatifMatrahOnce!: number

  @Column('numeric', { name: 'gelir_vergisi', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  gelirVergisi!: number

  @Column('numeric', { name: 'damga', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  damga!: number

  @Column('numeric', { name: 'gv_istisna', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  gvIstisna!: number

  @Column('numeric', { name: 'damga_istisna', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  damgaIstisna!: number

  @Column('numeric', { name: 'net', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  net!: number

  @Column('numeric', { name: 'sgk_isveren', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  sgkIsveren!: number

  @Column('numeric', { name: 'issizlik_isveren', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  issizlikIsveren!: number

  @Column('numeric', { name: 'isveren_maliyet', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  isverenMaliyet!: number

  @Column({ name: 'finans_islem_id', type: 'uuid', nullable: true })
  financeTransactionId!: string | null

  @Column({ name: 'odeme_tarihi', type: 'timestamptz', nullable: true })
  paidAt!: Date | null
}
