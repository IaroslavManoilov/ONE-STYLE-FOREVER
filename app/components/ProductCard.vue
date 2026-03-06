<script setup lang='ts'>
import type { Product } from '~/types/product'

const props = defineProps<{ product: Product }>()
const { add } = useCart()

const added = ref(false)

function onAdd() {
  add(props.product, 1)
  added.value = true
  setTimeout(() => (added.value = false), 900)
}
</script>

<template>
  <article class='card overflow-hidden group'>
    <div class='relative aspect-[4/3] bg-slate-50 grid place-items-center'>
      <img
        :src='product.image'
        :alt='product.title'
        class='h-full w-full object-contain p-8 transition duration-300 group-hover:scale-[1.03]'
        loading='lazy'
      />
      <div v-if='product.badge' class='absolute left-4 top-4'>
        <span class='chip bg-white/90'>{{ product.badge }}</span>
      </div>
    </div>

    <div class='p-5'>
      <div class='flex items-start justify-between gap-3'>
        <h3 class='font-bold leading-snug'>{{ product.title }}</h3>
        <div class='text-right'>
          <div class='text-xs text-slate-500'>{{ $t('product.from') }}</div>
          <div class='text-lg font-black text-slate-900'>{{ product.price }} MDL</div>
        </div>
      </div>

      <button class='btn-primary w-full mt-4' type='button' @click='onAdd'>
        {{ added ? $t('product.added') : $t('product.add') }}
      </button>
    </div>
  </article>
</template>
