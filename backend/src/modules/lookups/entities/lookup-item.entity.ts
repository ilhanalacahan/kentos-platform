import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

// A generic reference-data item: a key/value pair within a named list. The
// (list, key) pair is unique so a list never has two items with the same code.
@Entity({ schema: 'tanimlar', name: 'tanim_ogeleri' })
@Index('UQ_lookup_list_key', ['list', 'key'], { unique: true })
export class LookupItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index()
  @Column({ name: 'liste' })
  list!: string

  @Column({ name: 'anahtar' })
  key!: string

  @Column({ name: 'deger' })
  value!: string

  @Column({ name: 'sira', type: 'int', default: 0 })
  sortOrder!: number

  @Column({ name: 'aktif', default: true })
  isActive!: boolean

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'guncelleme_tarihi' })
  updatedAt!: Date
}
