import { Column, Entity, Index } from 'typeorm'

import type { LeaveStatus } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'
import { decimalTransformer } from '../../../common/decimal.transformer'

// İzin talebi + onay akışı (pending → approved/rejected).
@Entity({ schema: 'insan_kaynaklari', name: 'izin_talepleri' })
export class LeaveRequest extends BaseEntity {
  @Index()
  @Column({ name: 'personel_id', type: 'uuid' })
  employeeId!: string

  @Index()
  @Column({ name: 'izin_turu_id', type: 'uuid' })
  leaveTypeId!: string

  @Column({ name: 'baslangic_tarihi', type: 'date' })
  startDate!: string

  @Column({ name: 'bitis_tarihi', type: 'date' })
  endDate!: string

  /** Number of leave days (inclusive). */
  @Column('numeric', { name: 'gun_sayisi', precision: 6, scale: 1, default: 0, transformer: decimalTransformer })
  days!: number

  @Column({ name: 'neden', type: 'text', nullable: true })
  reason!: string | null

  @Index()
  @Column({ name: 'durum', default: 'pending' })
  status!: LeaveStatus

  @Column({ name: 'onaylayan_id', type: 'uuid', nullable: true })
  approvedById!: string | null
}
