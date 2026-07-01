import { Column, Entity, Index } from 'typeorm'

import type { PayrollParams } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// Bordro parametreleri — rates/brackets/minimum-wage, versioned BY YEAR so the
// numbers can change with the law without touching the engine.
@Entity({ schema: 'insan_kaynaklari', name: 'bordro_parametreleri' })
export class PayrollParamSet extends BaseEntity {
  @Index({ unique: true })
  @Column({ name: 'yil', type: 'int' })
  year!: number

  @Column({ name: 'parametreler', type: 'jsonb', default: () => "'{}'" })
  params!: PayrollParams
}
