import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm'

// A persisted refresh token, enabling rotation and revocation. The row id is the
// JWT `jti`; the refresh JWT only carries that id (+ sub), so a token is valid
// only while its row exists, is not revoked, and has not expired.
@Entity({ schema: 'yonetim', name: 'yenileme_tokenlari' })
export class RefreshToken {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index()
  @Column('uuid', { name: 'kullanici_id' })
  userId!: string

  @Column({ name: 'son_gecerlilik', type: 'timestamptz' })
  expiresAt!: Date

  @Column({ name: 'iptal_tarihi', type: 'timestamptz', nullable: true })
  revokedAt!: Date | null

  // The id of the token that replaced this one (rotation trail).
  @Column({ name: 'yenisi_id', type: 'uuid', nullable: true })
  replacedById!: string | null

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date
}
