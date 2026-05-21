import { createClient } from '@/lib/supabase/server'
import { StoreList } from '@/components/dashboard/store-list'
import { CreateStoreButton } from '@/components/dashboard/create-store-button'

export default async function StoresPage() {
  const supabase = await createClient()
  const { data: stores } = await supabase
    .from('stores')
    .select('*')
    .order('created_at', { ascending: false })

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
      <StoreList stores={stores ?? []} />
    </div>
  )
}