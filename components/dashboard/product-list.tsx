import { type Product } from '@/lib/types'
import { ProductRow } from './product-row'

interface ProductListProps {
  products: Product[]
  storeId: string
}

export function ProductList({ products, storeId }: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center border rounded-lg bg-background">
        <p className="text-muted-foreground">Esta loja ainda não tem produtos.</p>
        <p className="text-sm text-muted-foreground mt-1">Clica em &quot;Novo produto&quot; para adicionar.</p>
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden bg-background">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-muted/50">
            <th className="text-left px-4 py-3 font-medium text-muted-foreground">Produto</th>
            <th className="text-left px-4 py-3 font-medium text-muted-foreground">Descrição</th>
            <th className="text-right px-4 py-3 font-medium text-muted-foreground">Preço</th>
            <th className="text-center px-4 py-3 font-medium text-muted-foreground">Estado</th>
            <th className="text-right px-4 py-3 font-medium text-muted-foreground">Ações</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow key={product.id} product={product} storeId={storeId} />
          ))}
        </tbody>
      </table>
    </div>
  )
}