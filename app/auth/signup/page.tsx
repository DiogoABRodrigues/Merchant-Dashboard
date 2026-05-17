import { SignupForm } from '@/components/auth/signup-form'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function SignupPage() {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Criar conta</CardTitle>
        <CardDescription>
          Regista-te para começar a gerir as tuas lojas
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SignupForm />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Já tens conta?{' '}
          <Link href="/auth/login" className="text-primary hover:underline">
            Inicia sessão
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}