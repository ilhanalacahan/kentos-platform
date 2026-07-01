import * as React from 'react'
import { useMutation } from '@tanstack/react-query'
import { Check, RotateCcw, Save } from 'lucide-react'
import { toast } from 'sonner'

import { toApiError, type BranchDto, type ProductDto } from '@kentos/shared'

import { api } from '@/lib/api'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const NONE = 'none'
const cellKey = (branchId: string | null) => branchId ?? NONE

/**
 * Şube stok tablosu — her şube (ve şubesiz "Genel" satırı) için düzenlenebilir
 * mutlak miktar; tek "Kaydet" değişen satırları toplu olarak `setStock` ile
 * uygular.
 */
export function StockMatrix({
  product,
  branches,
  canStock,
  refetch,
}: {
  product: ProductDto
  branches: BranchDto[]
  canStock: boolean
  refetch: () => void
}) {
  const rows = React.useMemo(
    () => [
      { key: NONE, branchId: null as string | null, name: 'Genel', code: '' },
      ...branches.map((b) => ({ key: b.id, branchId: b.id as string | null, name: b.name, code: b.code })),
    ],
    [branches],
  )

  // Original on-hand per branch (absolute), from the product's stock breakdown.
  const original = React.useMemo(() => {
    const map: Record<string, number> = {}
    for (const s of product.stock ?? []) map[cellKey(s.branchId)] = s.quantity
    return map
  }, [product.stock])

  const [values, setValues] = React.useState<Record<string, string>>({})

  // (Re)seed the editable grid whenever the product reloads.
  React.useEffect(() => {
    const init: Record<string, string> = {}
    for (const r of rows) {
      const k = cellKey(r.branchId)
      init[k] = String(original[k] ?? 0)
    }
    setValues(init)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id, product.updatedAt, rows.length])

  const isDirty = (k: string) => (values[k] ?? '') !== String(original[k] ?? 0)
  const dirtyKeys = Object.keys(values).filter(isDirty)
  const num = (k: string) => Number(values[k]) || 0

  const grandTotal = rows.reduce((s, r) => s + num(cellKey(r.branchId)), 0)

  const save = useMutation({
    mutationFn: async () => {
      for (const k of dirtyKeys) {
        await api.inventory.products.setStock(product.id, {
          branchId: k === NONE ? null : k,
          quantity: Number(values[k]) || 0,
        })
      }
    },
    onSuccess: () => {
      toast.success(`${dirtyKeys.length} şube güncellendi`)
      refetch()
    },
    onError: (e) => toast.error('Kaydetme başarısız', { description: toApiError(e).message }),
  })

  const reset = () => {
    const init: Record<string, string> = {}
    for (const r of rows) {
      const k = cellKey(r.branchId)
      init[k] = String(original[k] ?? 0)
    }
    setValues(init)
  }

  const unit = product.unit

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      {/* başlık + kaydet çubuğu */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/40 px-4 py-3">
        <div>
          <h3 className="text-sm font-semibold">Şube Stok Tablosu</h3>
          <p className="text-xs text-muted-foreground">
            Şube miktarlarını düzenleyin, değişenleri tek seferde kaydedin.
          </p>
        </div>
        {canStock ? (
          <div className="flex items-center gap-2">
            {dirtyKeys.length > 0 ? (
              <Badge variant="warning" className="tabular-nums">
                {dirtyKeys.length} değişiklik
              </Badge>
            ) : (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Check className="size-3.5" /> Güncel
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={reset}
              disabled={dirtyKeys.length === 0 || save.isPending}
            >
              <RotateCcw className="size-4" />
              Sıfırla
            </Button>
            <Button
              size="sm"
              onClick={() => save.mutate()}
              disabled={dirtyKeys.length === 0 || save.isPending}
            >
              <Save className="size-4" />
              Kaydet
            </Button>
          </div>
        ) : null}
      </div>

      {/* tablo */}
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              <th className="sticky left-0 z-20 border-b bg-card px-4 py-2.5 text-left align-bottom">
                <span className="text-2xs font-medium tracking-wide text-muted-foreground uppercase">
                  Şube
                </span>
              </th>
              <th className="border-b bg-card px-3 py-2.5 text-center">
                <span className="text-2xs font-medium tracking-wide text-muted-foreground uppercase">
                  Miktar
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => {
              const k = cellKey(r.branchId)
              const dirty = isDirty(k)
              return (
                <tr key={r.key} className={cn(ri % 2 === 1 && 'bg-muted/20')}>
                  <td className="sticky left-0 z-10 border-b bg-inherit px-4 py-2">
                    <div className="font-medium whitespace-nowrap">{r.name}</div>
                    {r.code ? (
                      <div className="font-mono text-2xs text-muted-foreground">{r.code}</div>
                    ) : (
                      <div className="text-2xs text-muted-foreground">şubesiz</div>
                    )}
                  </td>
                  <td className="border-b px-2 py-1.5 text-center">
                    <input
                      type="number"
                      inputMode="decimal"
                      value={values[k] ?? ''}
                      disabled={!canStock || save.isPending}
                      onChange={(e) => setValues((v) => ({ ...v, [k]: e.target.value }))}
                      onFocus={(e) => e.currentTarget.select()}
                      className={cn(
                        'h-9 w-24 rounded-md border bg-background px-2 text-right tabular-nums outline-none transition-colors',
                        'focus:border-primary focus:ring-2 focus:ring-ring',
                        'disabled:cursor-default disabled:opacity-70',
                        dirty
                          ? 'border-warning bg-warning/10 font-semibold text-foreground'
                          : 'border-input',
                      )}
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr className="bg-muted/40">
              <td className="sticky left-0 z-10 bg-muted/40 px-4 py-2.5 text-2xs font-medium tracking-wide text-muted-foreground uppercase">
                Toplam
              </td>
              <td className="bg-primary/10 px-3 py-2.5 text-right font-mono font-bold tabular-nums text-primary">
                {grandTotal}
                {unit ? <span className="ml-1 text-2xs font-normal text-muted-foreground">{unit}</span> : null}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}
