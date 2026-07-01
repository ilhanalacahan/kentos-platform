import { Column, Entity, Index } from 'typeorm'

import type { AssetVehicleLogKind } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'
import {
  decimalTransformer,
  nullableDecimalTransformer,
} from '../../../common/decimal.transformer'

// Araç KM & Yakıt — usage ledger for vehicle assets. `yakit` = fuel purchase,
// `km` = odometer-only reading. The asset's currentOdometer is derived as the max
// odometer across these rows.
@Entity({ schema: 'envanter', name: 'demirbas_arac_kayitlari' })
export class AssetVehicleLog extends BaseEntity {
  @Index()
  @Column({ name: 'demirbas_id', type: 'uuid' })
  assetId!: string

  @Column({ name: 'tur', default: 'yakit' })
  kind!: AssetVehicleLogKind

  @Column({ name: 'tarih', type: 'date' })
  date!: string

  @Column('numeric', { name: 'kilometre', precision: 18, scale: 1, default: 0, transformer: decimalTransformer })
  odometer!: number

  @Column('numeric', {
    name: 'litre',
    precision: 18,
    scale: 2,
    nullable: true,
    transformer: nullableDecimalTransformer,
  })
  liters!: number | null

  @Column('numeric', {
    name: 'birim_fiyat',
    precision: 18,
    scale: 4,
    nullable: true,
    transformer: nullableDecimalTransformer,
  })
  unitPrice!: number | null

  @Column('numeric', {
    name: 'toplam_maliyet',
    precision: 18,
    scale: 2,
    nullable: true,
    transformer: nullableDecimalTransformer,
  })
  totalCost!: number | null

  @Column({ name: 'para_birimi', default: 'TRY' })
  currency!: string

  @Column({ name: 'yakit_tipi_anahtari', type: 'varchar', nullable: true })
  fuelTypeKey!: string | null

  @Column({ name: 'dolu_depo', default: false })
  isFull!: boolean

  @Column({ name: 'istasyon', type: 'varchar', nullable: true })
  station!: string | null

  @Column({ name: 'surucu_personel_id', type: 'uuid', nullable: true })
  driverEmployeeId!: string | null

  @Column({ name: 'surucu_personel_adi', type: 'varchar', nullable: true })
  driverEmployeeName!: string | null

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
