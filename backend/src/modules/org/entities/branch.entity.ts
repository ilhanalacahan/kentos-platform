import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

import type { BranchType } from '@kentos/shared'

// A branch: a physical location of the organization. Users are authorized for
// branches (see iam User.branches many-to-many). camelCase props → snake_case
// columns via the global SnakeNamingStrategy.
@Entity({ schema: 'organizasyon', name: 'subeler' })
export class Branch {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index({ unique: true })
  @Column({ name: 'kod' })
  code!: string

  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'tip', default: 'branch' })
  type!: BranchType

  @Column({ name: 'aciklama', default: '' })
  description!: string

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  // İletişim
  @Column({ name: 'telefon', default: '' })
  phone!: string

  @Column({ name: 'ikincil_telefon', default: '' })
  secondaryPhone!: string

  @Column({ name: 'faks', default: '' })
  fax!: string

  @Column({ name: 'eposta', default: '' })
  email!: string

  @Column({ name: 'web_sitesi', default: '' })
  website!: string

  // Adres
  @Column({ name: 'ulke', default: 'Türkiye' })
  country!: string

  @Column({ name: 'sehir', default: '' })
  city!: string

  @Column({ name: 'ilce', default: '' })
  district!: string

  @Column({ name: 'mahalle', default: '' })
  neighborhood!: string

  @Column({ name: 'adres', default: '' })
  addressLine!: string

  @Column({ name: 'posta_kodu', default: '' })
  postalCode!: string

  @Column({ name: 'enlem', type: 'double precision', nullable: true })
  latitude!: number | null

  @Column({ name: 'boylam', type: 'double precision', nullable: true })
  longitude!: number | null

  // Yetkili / Şube müdürü
  @Column({ name: 'yetkili_adi', default: '' })
  managerName!: string

  @Column({ name: 'yetkili_unvani', default: '' })
  managerTitle!: string

  @Column({ name: 'yetkili_telefonu', default: '' })
  managerPhone!: string

  @Column({ name: 'yetkili_epostasi', default: '' })
  managerEmail!: string

  // Yasal / Vergi
  @Column({ name: 'vergi_dairesi', default: '' })
  taxOffice!: string

  @Column({ name: 'vergi_no', default: '' })
  taxNumber!: string

  @Column({ name: 'acilis_tarihi', type: 'timestamptz', nullable: true })
  openingDate!: Date | null

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'guncelleme_tarihi' })
  updatedAt!: Date
}
