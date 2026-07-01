import { Column, Entity } from 'typeorm'

import type { RotationDay } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Vardiya rotasyon/döngü şablonu. `days` is one slot per cycle day (jsonb).
@Entity({ schema: 'insan_kaynaklari', name: 'vardiya_rotasyonlari' })
export class ShiftRotation extends BaseEntity {
  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'dongu_uzunlugu_gun', type: 'int', default: 1 })
  cycleLengthDays!: number

  @Column({ name: 'referans_tarih', type: 'date' })
  anchorDate!: string

  @Column({ name: 'gunler', type: 'jsonb', default: () => "'[]'" })
  days!: RotationDay[]

  @Column({ name: 'aciklama', type: 'text', nullable: true })
  description!: string | null

  @Column({ name: 'aktif', default: true })
  isActive!: boolean
}
