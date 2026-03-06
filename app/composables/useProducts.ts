import type { Product, ProductCategory } from '~/types/product'

type ProductExt = Product & { imageScale?: number }

const demoProducts: ProductExt[] = [
  { id: 'p1', title: 'Minimal Hoodie', price: 699, category: 'clothes', image: '/images/os11.png', badge: 'NEW', imageScale: 1.0 },
  { id: 'p2', title: 'Street Jacket', price: 1199, category: 'clothes', image: '/images/os13.png', badge: 'HOT', imageScale: 1.22 },
  { id: 'p3', title: 'Leather Belt', price: 299, category: 'accessories', image: '/images/os13.png', imageScale: 1.18 },
  { id: 'p4', title: 'Classic Watch', price: 899, category: 'accessories', image: '/images/os11.png', imageScale: 1.0 },
  { id: 'p5', title: 'Wireless Earbuds', price: 999, category: 'gadgets', image: '/images/os11.png', badge: 'SALE', imageScale: 1.0 },
  { id: 'p6', title: 'Smart Bracelet', price: 549, category: 'gadgets', image: '/images/os13.png', imageScale: 1.18 }
]

export function useProducts() {
  const products = useState<ProductExt[]>('products', () => demoProducts)

  const categories: Array<{ key: 'all' | ProductCategory; labelKey: string }> = [
    { key: 'all', labelKey: 'catalog.all' },
    { key: 'clothes', labelKey: 'catalog.clothes' },
    { key: 'accessories', labelKey: 'catalog.accessories' },
    { key: 'gadgets', labelKey: 'catalog.gadgets' }
  ]

  return { products, categories }
}