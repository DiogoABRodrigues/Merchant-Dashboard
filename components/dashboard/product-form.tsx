'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { type ProductState } from '@/lib/actions/products'
import { type Product } from '@/lib/types'
import { ToastHandler } from '@/components/dashboard/toast-handler'

interface ProductFormProps {
  action: (prevState: ProductState, formData: FormData) => Promise<ProductState>
  product?: Product
  onSuccess?: () => void
}

const initialState: ProductState = {}

export function ProductForm({ action, product, onSuccess }: ProductFormProps) {
  const [state, formAction, isPending] = useActionState(async (prev: ProductState, formData: FormData) => {
    const result = await action(prev, formData)
    if (result.success) onSuccess?.()
    return result
  }, initialState)

  return (
    <form action={formAction} className="space-y-4">
      <ToastHandler
        success={state.success}
        error={state.error}
        successMessage={product ? 'Produto atualizado com sucesso!' : 'Produto criado com sucesso!'}
      />
      {state.error && (
        <div className="rounded-md bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
          {state.error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="name">Nome do produto</Label>
        <Input id="name" name="name" defaultValue={product?.name} required />
        {state.fieldErrors?.name && <p className="text-xs text-destructive">{state.fieldErrors.name[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição <span className="text-muted-foreground">(opcional)</span></Label>
        <Input id="description" name="description" defaultValue={product?.description ?? ''} />
        {state.fieldErrors?.description && <p className="text-xs text-destructive">{state.fieldErrors.description[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="price">Preço (€)</Label>
        <Input
          id="price"
          name="price"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          defaultValue={product?.price}
          required
        />
        {state.fieldErrors?.price && <p className="text-xs text-destructive">{state.fieldErrors.price[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="is_available">Disponibilidade</Label>
        <select
          id="is_available"
          name="is_available"
          defaultValue={product?.is_available === false ? 'false' : 'true'}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <option value="true">Disponível</option>
          <option value="false">Indisponível</option>
        </select>
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'A guardar...' : product ? 'Guardar alterações' : 'Criar produto'}
      </Button>
    </form>
  )
}