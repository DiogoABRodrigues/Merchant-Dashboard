import { z } from 'zod'

export const productSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  description: z.string().optional(),
  price: z.coerce.number().positive('Preço deve ser positivo').multipleOf(0.01, 'Máximo 2 casas decimais'),
  is_available: z.boolean().default(true),
})

export type ProductFormData = z.infer<typeof productSchema>