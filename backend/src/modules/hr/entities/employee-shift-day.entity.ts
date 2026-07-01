import { Column, Entity, Index } from 'typeorm'

import type { ShiftDaySource, ShiftDayStatus } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Materialize edilmiş vardiya takvimi — one row per employee per day. shiftId null
// = OFF. UNIQUE(employeeId, workDate).
@Entity({ schema: 'insan_kaynaklari', name: 'personel_vardiya_gunleri' })
@Index(['employeeId', 'workDate'], { unique: true })
export class EmployeeShiftDay extends BaseEntity {
  @Index()
  @Column({ name: 'personel_id', type: 'uuid' })
  employeeId!: string

  @Column({ name: 'calisma_tarihi', type: 'date' })
  workDate!: string

  @Column({ name: 'vardiya_id', type: 'uuid', nullable: true })
  shiftId!: string | null

  @Column({ name: 'kaynak', default: 'rotation' })
  source!: ShiftDaySource

  @Column({ name: 'durum', default: 'draft' })
  status!: ShiftDayStatus
}
