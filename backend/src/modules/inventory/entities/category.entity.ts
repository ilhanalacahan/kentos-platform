import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

import type { CategoryFieldDef } from '@kentos/shared'

// A product category in an adjacency-list tree (`parentId` → parent, null = root).
// `fieldDefs` (jsonb) is the per-category product-attribute schema. Integrity
// (no cycles, no deleting a category with children) is enforced in the service.
@Entity({ schema: 'envanter', name: 'kategoriler' })
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index()
  @Column({ name: 'ust_id', type: 'uuid', nullable: true })
  parentId!: string | null

  @Column({ name: 'ad' })
  name!: string

  @Column({ name: 'kod', default: '' })
  code!: string

  @Column({ name: 'aciklama', default: '' })
  description!: string

  // Image address; a file picker will populate this later.
  @Column({ name: 'gorsel_url', default: '' })
  imageUrl!: string

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  @Column({ name: 'sira', type: 'int', default: 0 })
  sortOrder!: number

  // Custom product-field definitions for this category.
  @Column({ name: 'alan_tanimlari', type: 'jsonb', default: () => "'[]'" })
  fieldDefs!: CategoryFieldDef[]

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'guncelleme_tarihi' })
  updatedAt!: Date
}
