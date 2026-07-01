import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm'

import type { AuditAction, AuditLogChange } from '@kentos/shared'

// A data-layer audit entry: one tracked entity mutation, written automatically
// by AuditSubscriber inside the same transaction as the change. Itself excluded
// from auditing (see IGNORED_AUDIT_ENTITIES) to avoid recursion.
@Entity({ schema: 'yonetim', name: 'denetim_kayitlari' })
@Index(['entityType', 'entityId'])
@Index(['createdAt'])
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ name: 'varlik_tipi' })
  entityType!: string

  @Column({ name: 'varlik_id', type: 'varchar', nullable: true })
  entityId!: string | null

  @Column({ name: 'tablo_adi', type: 'varchar', nullable: true })
  tableName!: string | null

  @Column({ name: 'modul', type: 'varchar', nullable: true })
  module!: string | null

  @Column({ name: 'islem', type: 'varchar' })
  action!: AuditAction

  // Field-level diff ({ field, oldValue, newValue }[]) stored as jsonb.
  @Column({ name: 'degisiklikler', type: 'jsonb', default: () => "'[]'::jsonb" })
  changes!: AuditLogChange[]

  @Column({ name: 'ip_adresi', type: 'varchar', nullable: true })
  ipAddress!: string | null

  @Column({ name: 'kullanici_id', type: 'varchar', nullable: true })
  userId!: string | null

  @Column({ name: 'kullanici_adi', type: 'varchar', nullable: true })
  userName!: string | null

  @CreateDateColumn({ name: 'olusturma_tarihi', type: 'timestamptz' })
  createdAt!: Date
}
