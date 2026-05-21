'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Plus } from 'lucide-react'
import { StoreForm } from './store-form'
import { createStore } from '@/lib/actions/stores'

export function CreateStoreButton() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button className="shrink-0">
          <Plus className="h-4 w-4 mr-2" />
          Nova loja
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto z-[9999]">
        <div className="p-6">
          <SheetHeader>
            <SheetTitle>Nova loja</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <StoreForm action={createStore} onSuccess={() => setOpen(false)} />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}