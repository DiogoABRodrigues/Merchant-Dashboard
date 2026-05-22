'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { storeSchema } from '@/lib/validations/store'

export type StoreState = {
  error?: string
  fieldErrors?: Record<string, string[]>
  success?: boolean
}

export async function createStore(
  prevState: StoreState,
  formData: FormData
): Promise<StoreState> {
  const raw = {
    name: formData.get('name'),
    street: formData.get('street'),
    city: formData.get('city'),
    state: formData.get('state'),
    zip_code: formData.get('zip_code'),
    phone: formData.get('phone'),
    timezone: formData.get('timezone'),
    is_active: formData.get('is_active') === 'true',
  }

  const parsed = storeSchema.safeParse(raw)
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  const supabase = await createClient()
  const { data: merchant } = await supabase
    .from('merchants')
    .select('id')
    .single()

  if (!merchant) return { error: 'Merchant não encontrado.' }

  const { error } = await supabase
    .from('stores')
    .insert({ ...parsed.data, merchant_id: merchant.id })

  if (error) return { error: 'Erro ao criar loja. Tenta novamente.' }

  revalidatePath('/dashboard/stores')
  return { success: true }
}

export async function updateStore(
  id: string,
  prevState: StoreState,
  formData: FormData
): Promise<StoreState> {
  const raw = {
    name: formData.get('name'),
    street: formData.get('street'),
    city: formData.get('city'),
    state: formData.get('state'),
    zip_code: formData.get('zip_code'),
    phone: formData.get('phone'),
    timezone: formData.get('timezone'),
    is_active: formData.get('is_active') === 'true',
  }

  const parsed = storeSchema.safeParse(raw)
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('stores')
    .update(parsed.data)
    .eq('id', id)

  if (error) return { error: 'Erro ao atualizar loja. Tenta novamente.' }

  revalidatePath('/dashboard/stores')
  return { success: true }
}

export async function deactivateStore(id: string): Promise<StoreState> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('stores')
    .update({ is_active: false })
    .eq('id', id)

  if (error) return { error: 'Erro ao desativar loja. Tenta novamente.' }

  revalidatePath('/dashboard/stores')
  return { success: true }
}

export async function activateStore(id: string): Promise<StoreState> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('stores')
    .update({ is_active: true })
    .eq('id', id)

  if (error) return { error: 'Erro ao ativar loja. Tenta novamente.' }

  revalidatePath('/dashboard/stores')
  return { success: true }
}