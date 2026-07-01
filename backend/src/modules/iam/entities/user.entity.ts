import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

import { Branch } from '../../org/entities/branch.entity'
import { Role } from './role.entity'

// An application user authenticated with a local username + password. Roles
// (and through them permissions) drive authorization.
@Entity({ schema: 'yonetim', name: 'kullanicilar' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index({ unique: true })
  @Column({ name: 'kullanici_adi' })
  username!: string

  @Index({ unique: true })
  @Column({ name: 'eposta' })
  email!: string

  // bcrypt hash; never serialized out of the API (services map to DTOs).
  @Column({ name: 'parola_hash', select: false })
  passwordHash!: string

  @Column({ name: 'ad', default: '' })
  firstName!: string

  @Column({ name: 'soyad', default: '' })
  lastName!: string

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  @ManyToMany(() => Role, { eager: true })
  @JoinTable({ name: 'kullanici_rolleri' })
  roles!: Role[]

  // Branches this user is authorized for (org module). Eager so the DTO mapper
  // always has them; the join table is owned here (the user side).
  @ManyToMany(() => Branch, { eager: true })
  @JoinTable({ name: 'kullanici_subeleri' })
  branches!: Branch[]

  // Telegram chat id for direct notifications/messages to this user.
  @Column({ name: 'telegram_sohbet_id', type: 'varchar', nullable: true })
  telegramChatId!: string | null

  // POS: can sign in to the register with a PIN; the PIN is bcrypt-hashed and
  // never serialized (like passwordHash).
  @Column({ name: 'pos_kullanicisi', default: false })
  isPosUser!: boolean

  @Column({ name: 'pos_pin_hash', type: 'varchar', nullable: true, select: false })
  posPinHash!: string | null

  @Column({ name: 'son_giris', type: 'timestamptz', nullable: true })
  lastLoginAt!: Date | null

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'guncelleme_tarihi' })
  updatedAt!: Date
}
