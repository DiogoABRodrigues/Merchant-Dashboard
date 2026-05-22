'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { productSchema } from '@/lib/validations/product'

export type ProductState = {
  error?: string
  fieldErrors?: Record<string, string[]>
  success?: boolean
}

export async function createProduct(
  storeId: string,
  prevState: ProductState,
  formData: FormData
): Promise<ProductState> {
  const raw = {
    name: formData.get('name'),
    description: formData.get('description') || undefined,
    price: formData.get('price'),
    is_available: formData.get('is_available') === 'true',
  }

  const parsed = productSchema.safeParse(raw)
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('products')
    .insert({ ...parsed.data, store_id: storeId })

  if (error) return { error: 'Erro ao criar produto. Tenta novamente.' }

  revalidatePath(`/dashboard/stores/${storeId}/products`)
  return { success: true }
}

export async function updateProduct(
  id: string,
  storeId: string,
  prevState: ProductState,
  formData: FormData
): Promise<ProductState> {
  const raw = {
    name: formData.get('name'),
    description: formData.get('description') || undefined,
    price: formData.get('price'),
    is_available: formData.get('is_available') === 'true',
  }

  const parsed = productSchema.safeParse(raw)
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('products')
    .update(parsed.data)
    .eq('id', id)

  if (error) return { error: 'Erro ao atualizar produto. Tenta novamente.' }

  revalidatePath(`/dashboard/stores/${storeId}/products`)
  return { success: true }
}

export async function deleteProduct(id: string, storeId: string): Promise<ProductState> {
  const supabase = await createClient()
  const { error } = await supabase.from('products').delete().eq('id', id)

  if (error) return { error: 'Erro ao eliminar produto. Tenta novamente.' }

  revalidatePath(`/dashboard/stores/${storeId}/products`)
  return { success: true }
}

export async function toggleProductAvailability(
  id: string,
  storeId: string,
  isAvailable: boolean
): Promise<ProductState> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('products')
    .update({ is_available: !isAvailable })
    .eq('id', id)

  if (error) return { error: 'Erro ao atualizar disponibilidade. Tenta novamente.' }

  revalidatePath(`/dashboard/stores/${storeId}/products`)
  return { success: true }
}