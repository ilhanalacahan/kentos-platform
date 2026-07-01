import { Column, Entity, Index } from 'typeorm'

import type { AssetAssignmentStatus } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Zimmet (custody) ledger row. The single `active` row per asset is the current
// custodian; assign/return/transfer open and close rows. `employeeName` is
// snapshotted so the ledger reads correctly even if the personel record changes.
@Entity({ schema: 'envanter', name: 'demirbas_zimmetleri' })
export class AssetAssignment extends BaseEntity {
  @Index()
  @Column({ name: 'demirbas_id', type: 'uuid' })
  assetId!: string

  @Index()
  @Column({ name: 'personel_id', type: 'uuid' })
  employeeId!: string

  @Column({ name: 'personel_adi' })
  employeeName!: string

  @Index()
  @Column({ name: 'durum', default: 'active' })
  status!: AssetAssignmentStatus

  @Column({ name: 'zimmetleyen_id', type: 'uuid', nullable: true })
  assignedById!: string | null

  @Column({ name: 'zimmetleyen_adi', type: 'varchar', nullable: true })
  assignedByName!: string | null

  @Column({ name: 'zimmet_tarihi', type: 'timestamptz' })
  assignedAt!: Date

  @Column({ name: 'iade_tarihi', type: 'timestamptz', nullable: true })
  returnedAt!: Date | null

  @Column({ name: 'transfer_id', type: 'uuid', nullable: true })
  transferId!: string | null

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
