'use client'

import { type Store } from '@/lib/types'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MapPin, Phone, Package } from 'lucide-react'
import { deactivateStore } from '@/lib/actions/stores'
import { EditStoreButton } from './edit-store-button'
import Link from 'next/link'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

interface StoreCardProps {
  store: Store
}

export function StoreCard({ store }: StoreCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{store.name}</CardTitle>
          <Badge variant={store.is_active ? 'default' : 'secondary'}>
            {store.is_active ? 'Ativa' : 'Inativa'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
          <span className="truncate">{store.street}, {store.city}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 flex-shrink-0" />
          <span>{store.phone}</span>
        </div>
      </CardContent>
      <CardFooter className="gap-2 pt-3">
        <Button variant="outline" size="sm" asChild className="flex-1">
          <Link href={`/dashboard/stores/${store.id}/products`}>
            <Package className="h-3.5 w-3.5 mr-1" />
            Produtos
          </Link>
        </Button>
        <EditStoreButton store={store} />
        {store.is_active && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                Desativar
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Desativar loja</AlertDialogTitle>
                <AlertDialogDescription>
                  Tens a certeza que queres desativar <strong>{store.name}</strong>?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <form action={deactivateStore.bind(null, store.id)}>
                  <AlertDialogAction type="submit" className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Desativar
                  </AlertDialogAction>
                </form>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </CardFooter>
    </Card>
  )
}