import { createClient } from '@/lib/supabase/server'
import { StoreList } from '@/components/dashboard/store-list'
import { CreateStoreButton } from '@/components/dashboard/create-store-button'
import { StoreFilters } from '@/components/dashboard/store-filters'
import { Suspense } from 'react'

interface StoresPageProps {
  searchParams: Promise<{ status?: string; q?: string }>
}

export default async function StoresPage({ searchParams }: StoresPageProps) {
  const { status, q } = await searchParams
  const supabase = await createClient()

  let query = supabase.from('stores').select('*').order('created_at', { ascending: false })

  if (status === 'active') query = query.eq('is_active', true)
  else if (status === 'inactive') query = query.eq('is_active', false)

  if (q) query = query.ilike('name', `%${q}%`)

  const { data: stores } = await query

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">As minhas lojas</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Gere as tuas lojas e os respetivos produtos
          </p>
        </div>
        <CreateStoreButton />
      </div>

      <Suspense>
        <StoreFilters />
      </Suspense>

      <StoreList stores={stores ?? []} />
    </div>
  )
}