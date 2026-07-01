import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

// On-hand stock of a Product at a branch. Branches (org_branches) double as
// stock locations. `branchId` null = general/unassigned stock. Uniqueness of
// (productId, branchId) is enforced in the service — Postgres treats NULLs as
// distinct, so a DB unique index can't.
@Entity({ schema: 'envanter', name: 'urun_stoklari' })
@Index(['productId', 'branchId'])
export class ProductStock {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Index()
  @Column({ name: 'urun_id', type: 'uuid' })
  productId!: string

  @Column({ name: 'sube_id', type: 'uuid', nullable: true })
  branchId!: string | null

  @Column({ name: 'miktar', type: 'double precision', default: 0 })
  quantity!: number

  @CreateDateColumn({ name: 'olusturma_tarihi' })
  createdAt!: Date

  @UpdateDateColumn({ name: 'guncelleme_tarihi' })
  updatedAt!: Date
}
