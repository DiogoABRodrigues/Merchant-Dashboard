'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { type StoreState } from '@/lib/actions/stores'
import { type Store } from '@/lib/types'
import { ToastHandler } from '@/components/dashboard/toast-handler'

const TIMEZONES = [
  { value: 'Europe/Lisbon', label: 'Lisboa (UTC+0/+1)' },
  { value: 'Europe/London', label: 'Londres (UTC+0/+1)' },
  { value: 'Europe/Paris', label: 'Paris (UTC+1/+2)' },
  { value: 'America/Sao_Paulo', label: 'São Paulo (UTC-3)' },
  { value: 'UTC', label: 'UTC' },
]

interface StoreFormProps {
  action: (prevState: StoreState, formData: FormData) => Promise<StoreState>
  store?: Store
  onSuccess?: () => void
}

const initialState: StoreState = {}

export function StoreForm({ action, store, onSuccess }: StoreFormProps) {
  const [state, formAction, isPending] = useActionState(async (prev: StoreState, formData: FormData) => {
    const result = await action(prev, formData)
    if (result.success) onSuccess?.()
    return result
  }, initialState)

  return (
    <form action={formAction} className="space-y-4">
      <ToastHandler
        success={state.success}
        error={state.error}
        successMessage={store ? 'Loja atualizada com sucesso!' : 'Loja criada com sucesso!'}
      />
      {state.error && (
        <div className="rounded-md bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 space-y-2">
          <Label htmlFor="name">Nome da loja</Label>
          <Input id="name" name="name" defaultValue={store?.name} required />
          {state.fieldErrors?.name && <p className="text-xs text-destructive">{state.fieldErrors.name[0]}</p>}
        </div>

        <div className="col-span-2 space-y-2">
          <Label htmlFor="street">Morada</Label>
          <Input id="street" name="street" defaultValue={store?.street} required />
          {state.fieldErrors?.street && <p className="text-xs text-destructive">{state.fieldErrors.street[0]}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">Cidade</Label>
          <Input id="city" name="city" defaultValue={store?.city} required />
          {state.fieldErrors?.city && <p className="text-xs text-destructive">{state.fieldErrors.city[0]}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">Distrito</Label>
          <Input id="state" name="state" defaultValue={store?.state} required />
          {state.fieldErrors?.state && <p className="text-xs text-destructive">{state.fieldErrors.state[0]}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="zip_code">Código postal</Label>
          <Input id="zip_code" name="zip_code" placeholder="1000-001" defaultValue={store?.zip_code} required />
          {state.fieldErrors?.zip_code && <p className="text-xs text-destructive">{state.fieldErrors.zip_code[0]}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Telefone</Label>
          <Input id="phone" name="phone" placeholder="+351912345678" defaultValue={store?.phone} required />
          {state.fieldErrors?.phone && <p className="text-xs text-destructive">{state.fieldErrors.phone[0]}</p>}
        </div>

        <div className="col-span-2 space-y-2">
          <Label htmlFor="timezone">Timezone</Label>
          <Select name="timezone" defaultValue={store?.timezone ?? 'Europe/Lisbon'}>
            <SelectTrigger>
              <SelectValue placeholder="Seleciona timezone" />
            </SelectTrigger>
            <SelectContent>
              {TIMEZONES.map((tz) => (
                <SelectItem key={tz.value} value={tz.value}>{tz.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {state.fieldErrors?.timezone && <p className="text-xs text-destructive">{state.fieldErrors.timezone[0]}</p>}
        </div>

        <input type="hidden" name="is_active" value={store?.is_active === false ? 'false' : 'true'} />
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'A guardar...' : store ? 'Guardar alterações' : 'Criar loja'}
      </Button>
    </form>
  )
}