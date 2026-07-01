import { Column, Entity, Index } from 'typeorm'

import type { AssetTransferStatus } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Zimmet devri (custody transfer) — the barcode handshake. The holder initiates a
// `pending` transfer with a random `token` (rendered as a QR); the receiver scans
// it (resolves by token) and accepts ("Devraldım"), moving custody. `token` is in
// REDACTED_AUDIT_FIELDS so it never lands in an audit diff.
@Entity({ schema: 'envanter', name: 'demirbas_transferleri' })
export class AssetTransfer extends BaseEntity {
  @Index()
  @Column({ name: 'demirbas_id', type: 'uuid' })
  assetId!: string

  @Index()
  @Column({ name: 'durum', default: 'pending' })
  status!: AssetTransferStatus

  @Column({ name: 'gonderen_personel_id', type: 'uuid', nullable: true })
  fromEmployeeId!: string | null

  @Column({ name: 'gonderen_personel_adi', type: 'varchar', nullable: true })
  fromEmployeeName!: string | null

  @Column({ name: 'alan_personel_id', type: 'uuid', nullable: true })
  toEmployeeId!: string | null

  @Column({ name: 'alan_personel_adi', type: 'varchar', nullable: true })
  toEmployeeName!: string | null

  @Column({ name: 'kabul_eden_personel_id', type: 'uuid', nullable: true })
  acceptedByEmployeeId!: string | null

  @Column({ name: 'kabul_eden_personel_adi', type: 'varchar', nullable: true })
  acceptedByEmployeeName!: string | null

  @Column({ name: 'baslatan_id', type: 'uuid', nullable: true })
  initiatedById!: string | null

  @Column({ name: 'baslatan_adi', type: 'varchar', nullable: true })
  initiatedByName!: string | null

  @Index({ unique: true })
  @Column({ name: 'token' })
  token!: string

  @Column({ name: 'son_gecerlilik_tarihi', type: 'timestamptz', nullable: true })
  expiresAt!: Date | null

  @Column({ name: 'kabul_tarihi', type: 'timestamptz', nullable: true })
  acceptedAt!: Date | null

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
