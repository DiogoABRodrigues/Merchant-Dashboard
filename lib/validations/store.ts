import { z } from 'zod'

export const storeSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  street: z.string().min(3, 'Morada inválida'),
  city: z.string().min(2, 'Cidade inválida'),
  state: z.string().min(2, 'Distrito inválido'),
  zip_code: z.string().regex(/^\d{4}-\d{3}$/, 'Código postal inválido (ex: 1000-001)'),
  phone: z.string().regex(/^\+351\d{9}$/, 'Telefone inválido (ex: +351912345678)'),
  timezone: z.string().min(1, 'Timezone obrigatória'),
  is_active: z.boolean().default(true),
})

export type StoreFormData = z.infer<typeof storeSchema>