import { Column, Entity } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'

// İzin türü (yıllık, ücretsiz, hastalık, mazeret…).
@Entity({ schema: 'insan_kaynaklari', name: 'izin_turleri' })
export class LeaveType extends BaseEntity {
  @Column({ name: 'ad', default: '' })
  name!: string

  /** Paid leave (counts as a worked day for payroll). */
  @Column({ name: 'ucretli', default: true })
  paid!: boolean

  /** Deducts from the annual paid-leave balance (yıllık izin). */
  @Column({ name: 'yillik_bakiye_etkiler', default: false })
  affectsAnnualBalance!: boolean

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  @Column({ name: 'sira', type: 'int', default: 0 })
  sortOrder!: number
}
