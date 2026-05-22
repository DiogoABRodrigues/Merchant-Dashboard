'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { logout } from '@/lib/actions/auth'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Store, LogOut, ChefHat, X } from 'lucide-react'

interface SidebarProps {
  merchantName: string
}

const navItems = [
  { href: '/dashboard/stores', label: 'Lojas', icon: Store },
]

interface NavContentProps {
  merchantName: string
  pathname: string
  onClose: () => void
}

function NavContent({ merchantName, pathname, onClose }: NavContentProps) {
  return (
    <>
      <div className="p-6 border-b">
        <div className="flex items-center gap-2">
          <ChefHat className="h-6 w-6 text-primary" />
          <div>
            <p className="font-semibold text-sm">Merchant Dashboard</p>
            <p className="text-xs text-muted-foreground truncate">{merchantName}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t">
        <form action={logout}>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground" type="submit">
            <LogOut className="h-4 w-4" />
            Terminar sessão
          </Button>
        </form>
      </div>
    </>
  )
}

export function Sidebar({ merchantName }: SidebarProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 border-r bg-background flex-col">
        <NavContent merchantName={merchantName} pathname={pathname} onClose={() => {}} />
      </aside>

      {/* Mobile: drawer */}
      <div className="md:hidden">
        {mobileOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
        )}

        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-50 w-64 bg-background border-r flex flex-col transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
          <NavContent merchantName={merchantName} pathname={pathname} onClose={() => setMobileOpen(false)} />
        </aside>
      </div>
    </>
  )
}