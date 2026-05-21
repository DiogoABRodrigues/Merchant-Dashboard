'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, X } from 'lucide-react'

export function ProductFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const availability = searchParams.get('availability') ?? 'all'
  const search = searchParams.get('q') ?? ''

  const update = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value === '' || value === 'all') {
        params.delete(key)
      } else {
        params.set(key, value)
      }
      router.push(`${pathname}?${params.toString()}`)
    },
    [router, pathname, searchParams]
  )

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Pesquisar produtos..."
          className="pl-9 pr-8"
          defaultValue={search}
          onChange={(e) => update('q', e.target.value)}
        />
        {search && (
          <button
            onClick={() => update('q', '')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-1 border rounded-md p-1 w-fit">
        {(['all', 'available', 'unavailable'] as const).map((a) => {
          const labels = { all: 'Todos', available: 'Disponíveis', unavailable: 'Indisponíveis' }
          return (
            <Button
              key={a}
              variant={availability === a ? 'default' : 'ghost'}
              size="sm"
              className="h-7 text-xs px-3"
              onClick={() => update('availability', a)}
            >
              {labels[a]}
            </Button>
          )
        })}
      </div>
    </div>
  )
}