'use client'

import { useState } from 'react'
import { type Product } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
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

interface ProductCardProps {
  product: Product
  storeId: string
}

export function ProductCard({ product, storeId }: ProductCardProps) {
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
    <Card>
      <CardContent className="pt-4 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm">{product.name}</p>
            {product.description && (
              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{product.description}</p>
            )}
            <p className="font-mono text-sm mt-1">€{Number(product.price).toFixed(2)}</p>
          </div>

          <div className="flex flex-col items-end gap-2 shrink-0">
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

            <div className="flex items-center gap-1">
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
          </div>
        </div>
      </CardContent>
    </Card>
  )
}