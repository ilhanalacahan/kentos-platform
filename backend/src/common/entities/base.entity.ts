import {
  CreateDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

// Shared base for entities: uuid primary key + created/updated timestamps.
// New module entities should extend this instead of repeating the boilerplate.
// Physical column names are Turkish (see docs/veritabani-sozlugu.md); the TS
// property names stay English. `id` stays `id`.
export abstract class BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'guncelleme_tarihi' })
  updatedAt!: Date
}
