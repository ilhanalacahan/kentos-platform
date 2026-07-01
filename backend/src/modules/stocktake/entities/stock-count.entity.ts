import { Column, Entity, Index } from 'typeorm'

import type { StockCountKind, StockCountStatus } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// A stock-count (Stok/Envanter Sayımı) session header. On `create` it snapshots
// the expected on-hand (ProductStock) of every in-scope unit into stock_count_lines;
// counting accumulates physical quantities; on `approve` the difference is posted
// to inventory as "Sayım Fazlası" (in) / "Sayım Eksiği" (out) movements. A `blind`
// count hides expectedQty from the counter; approval is gated to a DIFFERENT user
// than the creator (segregation of duties).
@Entity({ schema: 'sayim', name: 'sayimlar' })
export class StockCount extends BaseEntity {
  @Index()
  @Column({ name: 'tur', default: 'full' })
  kind!: StockCountKind

  @Index()
  @Column({ name: 'durum', default: 'draft' })
  status!: StockCountStatus

  @Index()
  @Column({ name: 'sube_id', type: 'uuid', nullable: true })
  branchId!: string | null

  @Column({ name: 'kor', default: false })
  blind!: boolean

  @Column({ name: 'ad', default: '' })
  name!: string

  @Column({ name: 'planlanan_tarih', type: 'date', nullable: true })
  plannedDate!: string | null

  @Column({ name: 'baslangic_tarihi', type: 'timestamptz', nullable: true })
  startedAt!: Date | null

  @Column({ name: 'tamamlanma_tarihi', type: 'timestamptz', nullable: true })
  completedAt!: Date | null

  // Variance % above which a line is flagged for recount.
  @Column({ name: 'yeniden_sayim_esik_yuzdesi', type: 'double precision', default: 0 })
  recountThresholdPct!: number

  @Column({ name: 'kapsam_kategori_idleri', type: 'jsonb', default: () => "'[]'" })
  scopeCategoryIds!: string[]

  @Column({ name: 'kapsam_urun_idleri', type: 'jsonb', default: () => "'[]'" })
  scopeProductIds!: string[]

  // ABC class for a cycle count ('A' | 'B' | 'C'); null otherwise.
  @Column({ name: 'abc_sinifi', type: 'varchar', nullable: true })
  abcClass!: string | null

  // Behavioral flags captured at create-time (not surfaced in the DTO):
  // allow counting unlisted units (auto-add on scan); treat never-counted lines
  // as zero on approve.
  @Column({ name: 'listede_olmayani_ekle', default: false })
  allowAddUnlisted!: boolean

  @Column({ name: 'okutulmayani_sifir_say', default: false })
  countUnscannedAsZero!: boolean

  @Index()
  @Column({ name: 'olusturan_id', type: 'uuid' })
  createdById!: string

  @Column({ name: 'onaylayan_id', type: 'uuid', nullable: true })
  approvedById!: string | null

  @Column({ name: 'notlar', type: 'text', nullable: true })
  notes!: string | null
}
