import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'

// Personel vardiya ataması (kural katmanı) — an employee follows a rotation (at an
// offset) or a fixed shift over a date range. The materialized calendar
// (hr_employee_shift_days) is generated from these.
@Entity({ schema: 'insan_kaynaklari', name: 'personel_vardiyalari' })
export class EmployeeShift extends BaseEntity {
  @Index()
  @Column({ name: 'personel_id', type: 'uuid' })
  employeeId!: string

  @Index()
  @Column({ name: 'rotasyon_id', type: 'uuid', nullable: true })
  rotationId!: string | null

  @Column({ name: 'rotasyon_ofseti', type: 'int', default: 0 })
  rotationOffset!: number

  @Column({ name: 'sabit_vardiya_id', type: 'uuid', nullable: true })
  fixedShiftId!: string | null

  @Column({ name: 'gecerlilik_baslangic', type: 'date' })
  effectiveFrom!: string

  @Column({ name: 'gecerlilik_bitis', type: 'date', nullable: true })
  effectiveTo!: string | null
}
