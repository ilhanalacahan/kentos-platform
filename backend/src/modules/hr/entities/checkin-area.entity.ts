import { Column, Entity, Index } from 'typeorm'

import type { CheckinTimeWindow, GeoJsonGeometry } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Giriş alanı (geofence) — PostGIS geometry column ALWAYS named `geom`. Holds a
// Polygon (drawn boundary) or a Point (center used with toleranceMeters as a
// radius). TypeORM round-trips the value as GeoJSON. A GIST index on `geom` is
// added in the migration. Validation uses ST_DWithin(geom::geography, …).
@Entity({ schema: 'insan_kaynaklari', name: 'giris_alanlari' })
export class CheckinArea extends BaseEntity {
  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'kod', default: '' })
  code!: string

  @Index()
  @Column({ name: 'sube_id', type: 'uuid', nullable: true })
  branchId!: string | null

  @Column('geometry', { name: 'konum', srid: 4326, nullable: true })
  geom!: GeoJsonGeometry | null

  @Column({ name: 'tolerans_metre', type: 'int', default: 100 })
  toleranceMeters!: number

  @Column({ name: 'min_dogruluk_metre', type: 'int', default: 100 })
  minAccuracyMeters!: number

  @Column({ name: 'zaman_pencereleri', type: 'jsonb', default: () => "'[]'" })
  timeWindows!: CheckinTimeWindow[]

  @Column({ name: 'oznitelikler', type: 'jsonb', default: () => "'{}'" })
  attributes!: Record<string, unknown>

  @Column({ name: 'iceride_zorunlu', default: true })
  requireInside!: boolean

  @Column({ name: 'sahte_konuma_izin', default: false })
  allowMockLocation!: boolean

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
