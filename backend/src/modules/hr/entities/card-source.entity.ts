import { Column, Entity } from 'typeorm'

import type { AccessDirection } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Kartlı geçiş kaynağı (card-access device/system). `apiKey` is for a future
// public HTTP ingest server — masked on read, never serialized raw.
@Entity({ schema: 'insan_kaynaklari', name: 'kart_kaynaklari' })
export class CardSource extends BaseEntity {
  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'kod', default: '' })
  code!: string

  @Column({ name: 'tur', default: 'generic' })
  kind!: string

  @Column({ name: 'aciklama', type: 'text', nullable: true })
  description!: string | null

  @Column({ name: 'yapilandirma', type: 'jsonb', default: () => "'{}'" })
  config!: Record<string, unknown>

  @Column({ name: 'zaman_dilimi', default: 'Europe/Istanbul' })
  timezone!: string

  @Column({ name: 'yon_eslemesi', type: 'jsonb', default: () => "'{}'" })
  directionMapping!: Record<string, AccessDirection>

  // Secret — select:false so it never leaves the DB unless explicitly requested.
  @Column({ name: 'api_anahtari', type: 'varchar', nullable: true, select: false })
  apiKey!: string | null

  @Column({ name: 'aktif', default: true })
  isActive!: boolean
}
