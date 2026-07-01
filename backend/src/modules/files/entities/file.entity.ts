import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'
import type { FileKind, FileStorage } from '@kentos/shared'

// A stored file. Bytes live in the configured storage under the random
// `storedName`; everything else (human name, type, size, owner) is kept here.
// The owner is polymorphic — (entityType, entityId) reference ANY entity with no
// DB FK, so any module can attach files without coupling.
@Entity({ schema: 'dosya', name: 'dosyalar' })
@Index(['entityType', 'entityId'])
export class FileEntity extends BaseEntity {
  @Column({ name: 'ozgun_ad' })
  originalName!: string

  // Random, unguessable storage key — also the public access capability.
  @Index({ unique: true })
  @Column({ name: 'saklanan_ad' })
  storedName!: string

  @Column({ name: 'mime_tipi' })
  mimeType!: string

  @Column({ name: 'uzanti', default: '' })
  extension!: string

  // bigint in PG (returns string) → mapped to a JS number.
  @Column({
    name: 'boyut',
    type: 'bigint',
    default: 0,
    transformer: { to: (v: number) => v, from: (v: string | null) => (v == null ? 0 : Number(v)) },
  })
  size!: number

  @Column({ name: 'tur', default: 'file' })
  kind!: FileKind

  @Column({ name: 'resim_mi', default: false })
  isImage!: boolean

  @Column({ name: 'depolama', default: 'local' })
  storage!: FileStorage

  @Column({ name: 'varlik_tipi', type: 'varchar', nullable: true })
  entityType!: string | null

  @Column({ name: 'varlik_id', type: 'uuid', nullable: true })
  entityId!: string | null

  @Column({ name: 'sira', type: 'int', default: 0 })
  sortOrder!: number

  @Column({ name: 'yukleyen_id', type: 'uuid', nullable: true })
  uploadedById!: string | null
}
