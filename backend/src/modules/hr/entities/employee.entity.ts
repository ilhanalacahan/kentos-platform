import { Column, Entity, Index } from 'typeorm'

import type { EmploymentType, SalaryType, SgkStatus } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'
import { decimalTransformer } from '../../../common/decimal.transformer'

// Personel — distinct from a Contact (customer/supplier). Optionally linked to an
// iam User (`userId`) when the person also has an app login.
@Entity({ schema: 'insan_kaynaklari', name: 'personeller' })
export class Employee extends BaseEntity {
  @Column({ name: 'ad', default: '' })
  firstName!: string

  @Column({ name: 'soyad', default: '' })
  lastName!: string

  @Column({ name: 'tc_kimlik_no', default: '' })
  tcKimlikNo!: string

  @Column({ name: 'dogum_tarihi', type: 'date', nullable: true })
  birthDate!: string | null

  @Column({ name: 'ise_giris_tarihi', type: 'date' })
  hireDate!: string

  @Column({ name: 'isten_cikis_tarihi', type: 'date', nullable: true })
  terminationDate!: string | null

  @Column({ name: 'departman_anahtari', type: 'varchar', nullable: true })
  departmentKey!: string | null

  @Column({ name: 'pozisyon_anahtari', type: 'varchar', nullable: true })
  positionKey!: string | null

  @Column({ name: 'istihdam_tipi', default: 'full_time' })
  employmentType!: EmploymentType

  @Column({ name: 'maas_tipi', default: 'gross' })
  salaryType!: SalaryType

  @Column('numeric', { name: 'maas_tutari', precision: 18, scale: 2, default: 0, transformer: decimalTransformer })
  salaryAmount!: number

  @Column({ name: 'sgk_sicil_no', type: 'varchar', nullable: true })
  sgkSicilNo!: string | null

  @Column({ name: 'sgk_durumu', default: 'normal' })
  sgkStatus!: SgkStatus

  @Column({ name: 'iban', type: 'varchar', nullable: true })
  iban!: string | null

  @Column({ name: 'banka_adi', type: 'varchar', nullable: true })
  bankName!: string | null

  @Column({ name: 'telefon', type: 'varchar', nullable: true })
  phone!: string | null

  @Column({ name: 'eposta', type: 'varchar', nullable: true })
  email!: string | null

  @Column({ name: 'adres', type: 'text', nullable: true })
  address!: string | null

  @Index()
  @Column({ name: 'sube_id', type: 'uuid', nullable: true })
  branchId!: string | null

  @Index()
  @Column({ name: 'kullanici_id', type: 'uuid', nullable: true })
  userId!: string | null

  // PDKS — primary card-access mapping (printed decimal card number, string to keep
  // leading zeros). Fallbacks live in hr_employee_cards.
  @Index()
  @Column({ name: 'kart_no', type: 'varchar', nullable: true })
  cardNo!: string | null

  @Column({ name: 'yillik_izin_gunu', type: 'int', default: 14 })
  annualLeaveDays!: number

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
