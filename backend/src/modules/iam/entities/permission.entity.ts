import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm'

// A Permission is a single granular capability, keyed as
// "<module>.<resource>.<action>" (e.g. "iam.users.read"). Permissions form a
// fixed catalog seeded at startup; roles aggregate them.
@Entity({ schema: 'yonetim', name: 'izinler' })
export class Permission {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index({ unique: true })
  @Column({ name: 'anahtar' })
  key!: string

  @Column({ name: 'aciklama', default: '' })
  description!: string

  // Logical grouping for UI (usually the resource, e.g. "users").
  @Column({ name: 'grup', default: '' })
  group!: string

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date
}
