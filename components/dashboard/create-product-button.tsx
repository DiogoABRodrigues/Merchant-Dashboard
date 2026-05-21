'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Plus } from 'lucide-react'
import { ProductForm } from './product-form'
import { createProduct } from '@/lib/actions/products'

interface CreateProductButtonProps {
  storeId: string
}

export function CreateProductButton({ storeId }: CreateProductButtonProps) {
  const [open, setOpen] = useState(false)
  const action = createProduct.bind(null, storeId)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button className="shrink-0">
          <Plus className="h-4 w-4 mr-2" />
          Novo produto
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto">
        <div className="p-6">
          <SheetHeader>
            <SheetTitle>Novo produto</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <ProductForm action={action} onSuccess={() => setOpen(false)} />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}