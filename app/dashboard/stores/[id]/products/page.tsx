import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ProductList } from '@/components/dashboard/product-list'
import { CreateProductButton } from '@/components/dashboard/create-product-button'
import { ProductFilters } from '@/components/dashboard/product-filters'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Suspense } from 'react'

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ availability?: string; q?: string }>
}) {
  const { id } = await params
  const { availability, q } = await searchParams
  const supabase = await createClient()

  const { data: store } = await supabase
    .from('stores')
    .select('*')
    .eq('id', id)
    .single()

  if (!store) notFound()

  let query = supabase
    .from('products')
    .select('*')
    .eq('store_id', id)
    .order('created_at', { ascending: false })

  if (availability === 'available') query = query.eq('is_available', true)
  else if (availability === 'unavailable') query = query.eq('is_available', false)

  if (q) query = query.ilike('name', `%${q}%`)

  const { data: products } = await query

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/stores">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Lojas
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold">{store.name}</h1>
            <Badge variant={store.is_active ? 'default' : 'secondary'}>
              {store.is_active ? 'Ativa' : 'Inativa'}
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm mt-1">
            {products?.length ?? 0} produto{(products?.length ?? 0) !== 1 ? 's' : ''}
          </p>
        </div>
        <CreateProductButton storeId={id} />
      </div>

      <Suspense>
        <ProductFilters />
      </Suspense>

      <ProductList products={products ?? []} storeId={id} />
    </div>
  )
}