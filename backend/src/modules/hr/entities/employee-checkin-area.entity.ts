import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'

// Personel↔giriş alanı ataması (M:N). If an employee has NO rows here, they may
// check in from ANY active area (handled in the service).
@Entity({ schema: 'insan_kaynaklari', name: 'personel_giris_alanlari' })
@Index(['employeeId', 'areaId'], { unique: true })
export class EmployeeCheckinArea extends BaseEntity {
  @Index()
  @Column({ name: 'personel_id', type: 'uuid' })
  employeeId!: string

  @Index()
  @Column({ name: 'alan_id', type: 'uuid' })
  areaId!: string
}
