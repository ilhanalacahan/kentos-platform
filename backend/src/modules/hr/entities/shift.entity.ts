import { Column, Entity, Index } from 'typeorm'

import type { ShiftBreak } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Vardiya tanımı — reusable shift template. Breaks stored inline as jsonb.
@Entity({ schema: 'insan_kaynaklari', name: 'vardiyalar' })
export class Shift extends BaseEntity {
  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'kod', default: '' })
  code!: string

  @Column({ name: 'baslangic_saati', type: 'time' })
  startTime!: string

  @Column({ name: 'bitis_saati', type: 'time' })
  endTime!: string

  @Column({ name: 'gece_yarisini_gecer', default: false })
  crossesMidnight!: boolean

  @Column({ name: 'beklenen_dakika', type: 'int', default: 0 })
  expectedMinutes!: number

  @Column({ name: 'gec_kalma_toleransi_dk', type: 'int', default: 0 })
  lateGraceMin!: number

  @Column({ name: 'erken_cikis_toleransi_dk', type: 'int', default: 0 })
  earlyLeaveGraceMin!: number

  @Column({ name: 'erken_giris_kirpma_dk', type: 'int', default: 0 })
  earlyInClampMin!: number

  @Column({ name: 'renk', default: '#2563eb' })
  color!: string

  @Column({ name: 'izin_gunu', default: false })
  isDayOff!: boolean

  @Column({ name: 'molalar', type: 'jsonb', default: () => "'[]'" })
  breaks!: ShiftBreak[]

  @Index()
  @Column({ name: 'sube_id', type: 'uuid', nullable: true })
  branchId!: string | null

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
