export type Store = {
  id: string
  merchant_id: string
  name: string
  street: string
  city: string
  state: string
  zip_code: string
  phone: string
  timezone: string
  is_active: boolean
  created_at: string
}

export type Product = {
  id: string
  store_id: string
  name: string
  description: string | null
  price: number
  is_available: boolean
  created_at: string
}