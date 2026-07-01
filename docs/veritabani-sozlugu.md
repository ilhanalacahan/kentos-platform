# Veritabanı Sözlüğü (Kentos)

Bu belge Kentos veritabanının **fiziksel adlandırma** sözleşmesidir. Kural:

- **Yalnızca veritabanı adları Türkçe.** TypeScript entity property adları, DTO alanları, API sözleşmesi ve arayüz **İngilizce/camelCase kalır.**
- Türkçeleştirme `@Entity({ schema, name })` ve `@Column({ name })` **override'ları** ile yapılır — property adına dokunulmaz.
- **Her modül kendi PostgreSQL şemasında.** Şema namespace verdiği için tablo adlarında **modül öneki yoktur**.
- `id` birincil anahtar olarak `id` kalır; yabancı anahtarlar Türkçe + `_id` eki alır (ör. `sube_id`).
- SnakeNamingStrategy korunur ama her kolon açıkça adlandırıldığı için kolonlarda etkisizdir.

## Şema Haritası (modül → şema)

| Modül | Şema |
|---|---|
| iam + auth (Yönetim) | `yonetim` |
| org (Organizasyon) | `organizasyon` |
| lookups (Tanımlar) | `tanimlar` |
| inventory (Envanter) | `envanter` |
| hr (İnsan Kaynakları) | `insan_kaynaklari` |
| stocktake (Sayım) | `sayim` |
| feedback (Geri Bildirim) | `geri_bildirim` |
| files (Dosya) | `dosya` |
| settings (Ayarlar) | `ayarlar` |

## Ortak Kolon Sözlüğü (her entity'de aynı)

| Property (TS) | Kolon (DB) |
|---|---|
| id | `id` |
| createdAt | `olusturma_tarihi` |
| updatedAt | `guncelleme_tarihi` |
| createdById | `olusturan_id` |
| createdByName | `olusturan_adi` |
| name | `ad` |
| code | `kod` |
| description | `aciklama` |
| notes | `notlar` |
| isActive | `aktif` |
| isSystem | `sistem` |
| sortOrder | `sira` |
| type | `tip` |
| kind | `tur` |
| status | `durum` |
| date | `tarih` |
| userId | `kullanici_id` |
| userName | `kullanici_adi` |
| branchId | `sube_id` |
| employeeId | `personel_id` |
| employeeName | `personel_adi` |
| productId | `urun_id` |
| categoryId | `kategori_id` |
| quantity | `miktar` |
| unit | `birim` |
| barcode | `barkod` |
| currency | `para_birimi` |
| salePrice | `satis_fiyati` |
| purchasePrice | `alis_fiyati` |
| email | `eposta` |
| phone | `telefon` |
| imageUrl | `gorsel_url` |
| color | `renk` |

**Zaten Türkçe olan alan adları** (bordro, PDKS vb. — `brut`, `sgkMatrah`→`sgk_matrah`, `gelirVergisi`→`gelir_vergisi`, `tcKimlikNo`→`tc_kimlik_no`, `iban`, `plate`→`plaka`) doğal Türkçe snake_case olarak yazılır.

## Tablo Adları (şema.tablo)

**yonetim:** users→`kullanicilar`, roles→`roller`, permissions→`izinler`, audit_logs→`denetim_kayitlari`, error_logs→`hata_kayitlari`, refresh_tokens→`yenileme_tokenlari` · join: user_roles→`kullanici_rolleri`, role_permissions→`rol_izinleri`, user_branches→`kullanici_subeleri`

**organizasyon:** branches→`subeler`

**tanimlar:** lookup_items→`tanim_ogeleri`

**envanter:** products→`urunler`, categories→`kategoriler`, product_stocks→`urun_stoklari`, stock_movements→`stok_hareketleri`, stock_movement_types→`stok_hareket_tipleri`, product_packagings→`urun_paketlemeleri`, product_bundle_components→`urun_paket_bilesenleri`, modifier_groups→`secenek_gruplari`, product_modifier_links→`urun_secenek_baglantilari`, modifier_options→`secenekler`, assets→`demirbaslar`, asset_assignments→`demirbas_zimmetleri`, asset_transfers→`demirbas_transferleri`, asset_maintenance→`demirbas_bakimlari`, asset_vehicle_logs→`demirbas_arac_kayitlari`

**insan_kaynaklari:** employees→`personeller`, attendance_records→`pdks_kayitlari`, leave_types→`izin_turleri`, leave_requests→`izin_talepleri`, shifts→`vardiyalar`, shift_rotations→`vardiya_rotasyonlari`, employee_shifts→`personel_vardiyalari`, employee_shift_days→`personel_vardiya_gunleri`, timesheets→`puantajlar`, payroll_runs→`bordro_donemleri`, payslips→`bordrolar`, payroll_params→`bordro_parametreleri`, card_sources→`kart_kaynaklari`, checkin_areas→`giris_alanlari`, employee_cards→`personel_kartlari`, employee_checkin_areas→`personel_giris_alanlari`

**sayim:** stock_counts→`sayimlar`, stock_count_lines→`sayim_satirlari`, stock_count_scans→`sayim_okutmalari`

**geri_bildirim:** feedback→`geri_bildirimler`

**dosya:** files→`dosyalar`

**ayarlar:** user_settings→`kullanici_ayarlari`

## Not: Mantıksal modül anahtarı taşıyan alanlar

`role.module`, `files.entityType`, `stock_movements.sourceModule`, `audit_logs.module` gibi alanların **değerleri** modül anahtarıdır (İngilizce: `iam`, `inventory` …) ve değişmez; yalnız fiziksel kolon adı Türkçeleşir (ör. `source_module` → `kaynak_modul`).
