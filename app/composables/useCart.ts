import type { Product } from '~/types/product'

export type CartItem = {
  product: Product
  qty: number
}

export function useCart() {
  const items = useState<CartItem[]>('cart_items', () => [])

  const count = computed(() => items.value.reduce((sum, i) => sum + i.qty, 0))
  const total = computed(() => items.value.reduce((sum, i) => sum + i.qty * i.product.price, 0))

  function add(product: Product, qty = 1) {
    const found = items.value.find(i => i.product.id === product.id)
    if (found) found.qty += qty
    else items.value.push({ product, qty })
  }

  function dec(productId: string) {
    const idx = items.value.findIndex(i => i.product.id === productId)
    if (idx === -1) return
    items.value[idx].qty -= 1
    if (items.value[idx].qty <= 0) items.value.splice(idx, 1)
  }

  function remove(productId: string) {
    items.value = items.value.filter(i => i.product.id !== productId)
  }

  function clear() {
    items.value = []
  }

  return { items, count, total, add, dec, remove, clear }
}