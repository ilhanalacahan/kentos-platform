import { Column, Entity, Index } from 'typeorm'

import type {
  AttendanceDirection,
  AttendanceMethod,
  AttendanceStatus,
  GeoJsonPoint,
} from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'
import { nullableDecimalTransformer } from '../../../common/decimal.transformer'

// Giriş/çıkış kaydı — one table for mobile GPS, imported card events, and manual
// entries (`method` discriminates). `geom` (PostGIS Point) holds the check-in
// location; lat/lng kept numeric for display. UNIQUE(source, externalId) on card
// rows for idempotent re-import (partial index, added in the migration).
@Entity({ schema: 'insan_kaynaklari', name: 'pdks_kayitlari' })
@Index(['employeeId', 'eventTime'])
export class AttendanceRecord extends BaseEntity {
  @Index()
  @Column({ name: 'personel_id', type: 'uuid', nullable: true })
  employeeId!: string | null

  @Index()
  @Column({ name: 'sube_id', type: 'uuid', nullable: true })
  branchId!: string | null

  @Column({ name: 'olay_zamani', type: 'timestamptz' })
  eventTime!: Date

  @Column({ name: 'yon', default: 'unknown' })
  direction!: AttendanceDirection

  @Column({ name: 'yontem', default: 'mobile_gps' })
  method!: AttendanceMethod

  @Column('numeric', { name: 'enlem', precision: 9, scale: 6, nullable: true, transformer: nullableDecimalTransformer })
  lat!: number | null

  @Column('numeric', { name: 'boylam', precision: 9, scale: 6, nullable: true, transformer: nullableDecimalTransformer })
  lng!: number | null

  @Column('numeric', { name: 'dogruluk_metre', precision: 9, scale: 2, nullable: true, transformer: nullableDecimalTransformer })
  accuracyMeters!: number | null

  @Column('geometry', { name: 'konum', spatialFeatureType: 'Point', srid: 4326, nullable: true })
  geom!: GeoJsonPoint | null

  @Index()
  @Column({ name: 'alan_id', type: 'uuid', nullable: true })
  areaId!: string | null

  @Column('numeric', { name: 'mesafe_metre', precision: 12, scale: 2, nullable: true, transformer: nullableDecimalTransformer })
  distanceMeters!: number | null

  @Column({ name: 'geofence_icinde', default: false })
  withinGeofence!: boolean

  @Column({ name: 'zaman_penceresi_icinde', default: false })
  withinTimeWindow!: boolean

  @Column({ name: 'sahte_konum', default: false })
  isMockLocation!: boolean

  @Column({ name: 'durum', default: 'valid' })
  status!: AttendanceStatus

  @Column({ name: 'isaret_nedeni', type: 'varchar', nullable: true })
  flagReason!: string | null

  @Column({ name: 'kart_no', type: 'varchar', nullable: true })
  cardNo!: string | null

  @Index()
  @Column({ name: 'kaynak', type: 'varchar', nullable: true })
  source!: string | null

  @Column({ name: 'harici_id', type: 'varchar', nullable: true })
  externalId!: string | null

  @Column({ name: 'cihaz_bilgisi', type: 'jsonb', nullable: true })
  deviceInfo!: Record<string, unknown> | null

  @Column({ name: 'vardiya_gunu_id', type: 'uuid', nullable: true })
  shiftDayId!: string | null

  @Column({ name: 'ham_veri', type: 'jsonb', nullable: true })
  raw!: Record<string, unknown> | null

  @Column({ name: 'olusturan_id', type: 'uuid', nullable: true })
  createdById!: string | null

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
