export type ProductCategory = 'clothes' | 'accessories' | 'gadgets'

export type Product = {
  id: string
  title: string
  price: number
  category: ProductCategory
  image: string
  badge?: string
}