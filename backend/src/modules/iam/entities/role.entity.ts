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

import { Permission } from './permission.entity'

// A Role groups permissions and is assigned to users. System roles (admin, user)
// are seeded and cannot be deleted.
@Entity({ schema: 'yonetim', name: 'roller' })
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index({ unique: true })
  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'aciklama', default: '' })
  description!: string

  // The module this role belongs to (one of @kentos/shared MODULE_KEYS).
  @Column({ name: 'modul', default: '' })
  module!: string

  // System roles are protected from deletion/rename in the API.
  @Column({ name: 'sistem', default: false })
  isSystem!: boolean

  @ManyToMany(() => Permission, { eager: true })
  @JoinTable({ name: 'rol_izinleri' })
  permissions!: Permission[]

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'guncelleme_tarihi' })
  updatedAt!: Date
}
