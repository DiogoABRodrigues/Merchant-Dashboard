'use client'

import { type Store } from '@/lib/types'
import { StoreCard } from './store-card'

interface StoreListProps {
  stores: Store[]
}

export function StoreList({ stores }: StoreListProps) {
  if (stores.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center border rounded-lg bg-background">
        <p className="text-muted-foreground">Ainda não tens lojas criadas.</p>
        <p className="text-sm text-muted-foreground mt-1">Clica em &quot;Nova loja&quot; para começar.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {stores.map((store) => (
        <StoreCard key={store.id} store={store} />
      ))}
    </div>
  )
}