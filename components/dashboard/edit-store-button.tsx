'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Pencil } from 'lucide-react'
import { StoreForm } from './store-form'
import { updateStore } from '@/lib/actions/stores'
import { type Store } from '@/lib/types'

interface EditStoreButtonProps {
  store: Store
}

export function EditStoreButton({ store }: EditStoreButtonProps) {
  const [open, setOpen] = useState(false)
  const action = updateStore.bind(null, store.id)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          <Pencil className="h-3.5 w-3.5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="p-6 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Editar loja</SheetTitle>
        </SheetHeader>
        <div className="mt-6">
          <StoreForm action={action} store={store} onSuccess={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  )
}