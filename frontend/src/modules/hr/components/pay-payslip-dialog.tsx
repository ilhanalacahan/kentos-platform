import * as React from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { toApiError, type PayslipDto } from '@kentos/shared'

import { api } from '@/lib/api'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { formatMoney } from '../format'

export function PayPayslipDialog({
  payslip,
  open,
  onOpenChange,
}: {
  payslip: PayslipDto | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const qc = useQueryClient()
  const [date, setDate] = React.useState(() => new Date().toISOString().slice(0, 10))

  React.useEffect(() => {
    if (open) {
      setDate(new Date().toISOString().slice(0, 10))
    }
  }, [open])

  const pay = useMutation({
    mutationFn: () => {
      if (!payslip) throw new Error('Pusula bulunamadı')
      return api.hr.payroll.pay(payslip.id, { date })
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['hr'] })
      toast.success('Maaş ödemesi kaydedildi')
      onOpenChange(false)
    },
    onError: (e) => toast.error('Ödenemedi', { description: toApiError(e).message }),
  })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Maaş Ödemesi</DialogTitle>
          <DialogDescription>
            {payslip
              ? `${payslip.employeeName} — net ${formatMoney(payslip.net)}`
              : 'Net maaşı ödeme tarihini seçerek kaydedin.'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div>
            <Label className="mb-1.5 block text-xs text-muted-foreground">Ödeme tarihi</Label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Vazgeç
          </Button>
          <Button disabled={pay.isPending} onClick={() => pay.mutate()}>
            Öde
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
