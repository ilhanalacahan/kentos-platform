import { Column, Entity, Index } from 'typeorm'

import { BaseEntity } from '../../../common/entities/base.entity'

// Personel kart eşlemesi — maps a card number (and/or external personnel id) to an
// employee. Supports replaced/multiple cards with validity windows.
@Entity({ schema: 'insan_kaynaklari', name: 'personel_kartlari' })
export class EmployeeCard extends BaseEntity {
  @Index()
  @Column({ name: 'personel_id', type: 'uuid' })
  employeeId!: string

  @Index()
  @Column({ name: 'kart_no' })
  cardNo!: string

  @Index()
  @Column({ name: 'harici_personel_id', type: 'varchar', nullable: true })
  externalPersonnelId!: string | null

  @Column({ name: 'gecerlilik_baslangic', type: 'date', nullable: true })
  validFrom!: string | null

  @Column({ name: 'gecerlilik_bitis', type: 'date', nullable: true })
  validTo!: string | null

  @Column({ name: 'aktif', default: true })
  isActive!: boolean
}
