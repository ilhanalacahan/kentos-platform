import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm'

import type { ErrorLogOrigin, ErrorLogStatus } from '@kentos/shared'

// A captured error (500 from the server's exception filter, or a client-reported
// one). Repeats of the same fingerprint (hash) fold into a single row whose
// occurrenceCount / lastSeenAt advance. Excluded from auditing.
@Entity({ schema: 'yonetim', name: 'hata_kayitlari' })
@Index(['hash'], { unique: true })
@Index(['status'])
@Index(['origin'])
@Index(['lastSeenAt'])
export class ErrorLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({ name: 'ozet' })
  hash!: string

  @Column({ name: 'kaynak_tipi', type: 'varchar', default: 'server' })
  origin!: ErrorLogOrigin

  @Column({ name: 'modul', type: 'varchar', nullable: true })
  module!: string | null

  @Column({ name: 'mesaj', type: 'text' })
  message!: string

  @Column({ name: 'istisna_tipi' })
  exceptionType!: string

  @Column({ name: 'yigin_izi', type: 'text', nullable: true })
  stackTrace!: string | null

  @Column({ name: 'kaynak', type: 'varchar', nullable: true })
  source!: string | null

  @Column({ name: 'dosya_adi', type: 'varchar', nullable: true })
  fileName!: string | null

  @Column({ name: 'satir_no', type: 'int', nullable: true })
  lineNumber!: number | null

  @Column({ name: 'http_metodu', type: 'varchar', nullable: true })
  httpMethod!: string | null

  @Column({ name: 'yol', type: 'varchar', nullable: true })
  path!: string | null

  @Column({ name: 'sorgu_dizesi', type: 'text', nullable: true })
  queryString!: string | null

  @Column({ name: 'durum_kodu', type: 'int', default: 500 })
  statusCode!: number

  @Column({ name: 'ip_adresi', type: 'varchar', nullable: true })
  ipAddress!: string | null

  @Column({ name: 'kullanici_ajani', type: 'text', nullable: true })
  userAgent!: string | null

  @Column({ name: 'basliklar', type: 'jsonb', nullable: true })
  headers!: Record<string, string> | null

  @Column({ name: 'kullanici_id', type: 'varchar', nullable: true })
  userId!: string | null

  @Column({ name: 'kullanici_adi', type: 'varchar', nullable: true })
  userName!: string | null

  @Column({ name: 'durum', type: 'varchar', default: 'new' })
  status!: ErrorLogStatus

  @Column({ name: 'gelistirici_notlari', type: 'text', nullable: true })
  developerNotes!: string | null

  @Column({ name: 'tekrar_sayisi', type: 'int', default: 1 })
  occurrenceCount!: number

  @Column({ name: 'ilk_gorulme', type: 'timestamptz' })
  firstSeenAt!: Date

  @Column({ name: 'son_gorulme', type: 'timestamptz' })
  lastSeenAt!: Date
}
