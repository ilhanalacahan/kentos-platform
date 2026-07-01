import { Column, Entity, Index } from 'typeorm'

import type { PayrollRunStatus } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Bordro dönemi — one run per (year, month). Holds the period's payslips.
@Entity({ schema: 'insan_kaynaklari', name: 'bordro_donemleri' })
@Index(['year', 'month'], { unique: true })
export class PayrollRun extends BaseEntity {
  @Column({ name: 'yil', type: 'int' })
  year!: number

  @Column({ name: 'ay', type: 'int' })
  month!: number

  @Column({ name: 'durum', default: 'draft' })
  status!: PayrollRunStatus

  @Index()
  @Column({ name: 'sube_id', type: 'uuid', nullable: true })
  branchId!: string | null

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
