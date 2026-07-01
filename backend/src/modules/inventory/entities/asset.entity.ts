import { Column, Entity, Index } from 'typeorm'

import type { AssetStatus } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'
import {
  decimalTransformer,
  nullableDecimalTransformer,
} from '../../../common/decimal.transformer'

// Demirbaş (fixed asset) — a single tracked unit the business owns: equipment,
// machinery, vehicles, computers, furniture. Independent of product stock-on-hand.
// The current custodian is denormalized here (currentEmployee*) for a fast
// "kimde?" lookup; the full custody history lives in `inventory_asset_assignments`.
@Entity({ schema: 'envanter', name: 'demirbaslar' })
export class Asset extends BaseEntity {
  @Index({ unique: true })
  @Column({ name: 'kod' })
  code!: string

  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'demirbas_tipi_anahtari', type: 'varchar', nullable: true })
  assetTypeKey!: string | null

  @Index()
  @Column({ name: 'barkod', type: 'varchar', nullable: true })
  barcode!: string | null

  @Column({ name: 'seri_no', type: 'varchar', nullable: true })
  serialNo!: string | null

  @Column({ name: 'marka', type: 'varchar', nullable: true })
  brand!: string | null

  @Column({ name: 'model', type: 'varchar', nullable: true })
  model!: string | null

  @Column({ name: 'alis_tarihi', type: 'date', nullable: true })
  purchaseDate!: string | null

  @Column('numeric', { name: 'alis_degeri', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  purchaseValue!: number

  @Column({ name: 'para_birimi', default: 'TRY' })
  currency!: string

  @Index()
  @Column({ name: 'tedarikci_cari_id', type: 'uuid', nullable: true })
  supplierContactId!: string | null

  @Column({ name: 'garanti_bitis', type: 'date', nullable: true })
  warrantyEnd!: string | null

  @Index()
  @Column({ name: 'sube_id', type: 'uuid', nullable: true })
  branchId!: string | null

  @Index()
  @Column({ name: 'durum', default: 'depoda' })
  status!: AssetStatus

  @Column({ name: 'durum_nedeni', type: 'varchar', nullable: true })
  statusReason!: string | null

  @Column({ name: 'durum_notu', type: 'text', nullable: true })
  statusNote!: string | null

  @Column({ name: 'durum_degisim_tarihi', type: 'timestamptz', nullable: true })
  statusChangedAt!: Date | null

  @Index()
  @Column({ name: 'mevcut_personel_id', type: 'uuid', nullable: true })
  currentEmployeeId!: string | null

  @Column({ name: 'mevcut_personel_adi', type: 'varchar', nullable: true })
  currentEmployeeName!: string | null

  @Column({ name: 'mevcut_zimmet_id', type: 'uuid', nullable: true })
  currentAssignmentId!: string | null

  @Column({ name: 'arac_mi', default: false })
  isVehicle!: boolean

  @Column({ name: 'plaka', type: 'varchar', nullable: true })
  plate!: string | null

  @Column({ name: 'sasi_no', type: 'varchar', nullable: true })
  chassisNo!: string | null

  @Column({ name: 'motor_no', type: 'varchar', nullable: true })
  engineNo!: string | null

  @Column({ name: 'model_yili', type: 'int', nullable: true })
  modelYear!: number | null

  @Column({ name: 'yakit_tipi_anahtari', type: 'varchar', nullable: true })
  fuelTypeKey!: string | null

  @Column('numeric', {
    name: 'mevcut_kilometre',
    precision: 18,
    scale: 1,
    nullable: true,
    transformer: nullableDecimalTransformer,
  })
  currentOdometer!: number | null

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null

  @Column({ name: 'aktif', default: true })
  isActive!: boolean
}
