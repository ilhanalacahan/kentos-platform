import { Column, Entity, Index } from 'typeorm'

import type {
  AssetMaintenanceStatus,
  AssetMaintenanceType,
} from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'
import {
  decimalTransformer,
  nullableDecimalTransformer,
} from '../../../common/decimal.transformer'

// Bakım/Onarım — maintenance & repair record for a demirbaş (incl. vehicles).
@Entity({ schema: 'envanter', name: 'demirbas_bakimlari' })
export class AssetMaintenance extends BaseEntity {
  @Index()
  @Column({ name: 'demirbas_id', type: 'uuid' })
  assetId!: string

  @Column({ name: 'tip', default: 'bakim' })
  type!: AssetMaintenanceType

  @Column({ name: 'durum', default: 'tamamlandi' })
  status!: AssetMaintenanceStatus

  @Column({ name: 'tarih', type: 'date' })
  date!: string

  @Column('numeric', { name: 'maliyet', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  cost!: number

  @Column({ name: 'para_birimi', default: 'TRY' })
  currency!: string

  @Column({ name: 'saglayici_cari_id', type: 'uuid', nullable: true })
  vendorContactId!: string | null

  @Column('numeric', {
    name: 'kilometre',
    precision: 18,
    scale: 1,
    nullable: true,
    transformer: nullableDecimalTransformer,
  })
  odometer!: number | null

  @Column({ name: 'aciklama', type: 'text', nullable: true })
  description!: string | null

  @Column({ name: 'sonraki_bakim_tarihi', type: 'date', nullable: true })
  nextDueDate!: string | null

  @Column('numeric', {
    name: 'sonraki_bakim_kilometresi',
    precision: 18,
    scale: 1,
    nullable: true,
    transformer: nullableDecimalTransformer,
  })
  nextDueOdometer!: number | null

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
