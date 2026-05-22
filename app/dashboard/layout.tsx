import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Sidebar } from '@/components/dashboard/sidebar'
import { MobileHeader } from '@/components/dashboard/mobile-header'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: merchant } = await supabase
    .from('merchants')
    .select('name')
    .single()

  return (
    <div className="flex h-screen bg-muted/40">
      <Sidebar merchantName={merchant?.name ?? 'Merchant'} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <MobileHeader merchantName={merchant?.name ?? 'Merchant'} />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}