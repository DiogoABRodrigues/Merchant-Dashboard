'use client'

import { useState } from 'react'
import { type Product } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Pencil, Trash2 } from 'lucide-react'
import { deleteProduct, toggleProductAvailability, updateProduct } from '@/lib/actions/products'
import { toast } from 'sonner'
import { ProductForm } from './product-form'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

interface ProductRowProps {
  product: Product
  storeId: string
}

export function ProductRow({ product, storeId }: ProductRowProps) {
  const [open, setOpen] = useState(false)
  const updateAction = updateProduct.bind(null, product.id, storeId)
  const toggleAction = async () => {
    const result = await toggleProductAvailability(product.id, storeId, product.is_available)
    if (result.error) toast.error(result.error)
  }
  const deleteAction = async () => {
    const result = await deleteProduct(product.id, storeId)
    if (result.success) toast.success('Produto removido com sucesso!')
    if (result.error) toast.error(result.error)
  }

  return (
    <tr className="border-b last:border-0 hover:bg-muted/30 transition-colors">
      <td className="px-4 py-3 font-medium">{product.name}</td>
      <td className="px-4 py-3 text-muted-foreground max-w-[200px] truncate">
        {product.description ?? '—'}
      </td>
      <td className="px-4 py-3 text-right font-mono">
        €{Number(product.price).toFixed(2)}
      </td>
      <td className="px-4 py-3 text-center">
        <form action={toggleAction}>
          <button type="submit">
            <Badge
              variant={product.is_available ? 'default' : 'secondary'}
              className="cursor-pointer hover:opacity-80 transition-opacity"
            >
              {product.is_available ? 'Disponível' : 'Indisponível'}
            </Badge>
          </button>
        </form>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm">
                <Pencil className="h-3.5 w-3.5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto">
              <div className="p-6">
                <SheetHeader>
                  <SheetTitle>Editar produto</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <ProductForm action={updateAction} product={product} onSuccess={() => setOpen(false)} />
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Remover produto</AlertDialogTitle>
                <AlertDialogDescription>
                  Tens a certeza que queres remover <strong>{product.name}</strong>? Esta ação não pode ser desfeita.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="flex-row justify-end gap-2">
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <form action={deleteAction}>
                  <AlertDialogAction type="submit" className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Remover
                  </AlertDialogAction>
                </form>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </td>
    </tr>
  )
}