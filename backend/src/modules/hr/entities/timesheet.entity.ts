import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'
import { decimalTransformer } from '../../../common/decimal.transformer'

// Puantaj — one row per employee per month, feeding payroll's day count.
@Entity({ schema: 'insan_kaynaklari', name: 'puantajlar' })
@Index(['employeeId', 'year', 'month'], { unique: true })
export class Timesheet extends BaseEntity {
  @Index()
  @Column({ name: 'personel_id', type: 'uuid' })
  employeeId!: string

  @Column({ name: 'yil', type: 'int' })
  year!: number

  @Column({ name: 'ay', type: 'int' })
  month!: number

  @Column('numeric', { name: 'calisilan_gun', precision: 5, scale: 1, default: 30, transformer: decimalTransformer })
  workedDays!: number

  @Column('numeric', { name: 'hafta_sonu_gun', precision: 5, scale: 1, default: 0, transformer: decimalTransformer })
  weekendDays!: number

  @Column('numeric', { name: 'tatil_gun', precision: 5, scale: 1, default: 0, transformer: decimalTransformer })
  holidayDays!: number

  @Column('numeric', { name: 'fazla_mesai_saati', precision: 6, scale: 1, default: 0, transformer: decimalTransformer })
  overtimeHours!: number

  @Column('numeric', { name: 'devamsizlik_gun', precision: 5, scale: 1, default: 0, transformer: decimalTransformer })
  absentDays!: number

  @Column('numeric', { name: 'ucretli_izin_gun', precision: 5, scale: 1, default: 0, transformer: decimalTransformer })
  paidLeaveDays!: number

  @Column('numeric', { name: 'ucretsiz_izin_gun', precision: 5, scale: 1, default: 0, transformer: decimalTransformer })
  unpaidLeaveDays!: number

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
