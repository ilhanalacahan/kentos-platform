import { Column, Entity, Index } from 'typeorm'

import type { FeedbackPriority, FeedbackStatus, FeedbackType } from '@kentos/shared'

import { BaseEntity } from '../../../common/entities/base.entity'

// A piece of in-app feedback (istek/talep/öneri/hata). The optional annotated
// screenshot is stored via the files module and referenced by screenshotFileId.
@Entity({ schema: 'geri_bildirim', name: 'geri_bildirimler' })
export class Feedback extends BaseEntity {
  @Column({ name: 'tip', default: 'request' })
  type!: FeedbackType

  @Column({ name: 'baslik', default: '' })
  title!: string

  @Column({ name: 'mesaj', type: 'text' })
  message!: string

  @Index()
  @Column({ name: 'durum', default: 'new' })
  status!: FeedbackStatus

  @Column({ name: 'oncelik', default: 'normal' })
  priority!: FeedbackPriority

  @Column({ name: 'sayfa_url', type: 'text', nullable: true })
  pageUrl!: string | null

  @Column({ name: 'ekran_goruntusu_dosya_id', type: 'uuid', nullable: true })
  screenshotFileId!: string | null

  @Index()
  @Column({ name: 'olusturan_id', type: 'uuid' })
  createdById!: string
}
