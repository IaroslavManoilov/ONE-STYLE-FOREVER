<script setup lang='ts'>
import type { ProductCategory } from '~/types/product'

const { products, categories } = useProducts()

const q = ref('')
const active = ref<'all' | ProductCategory>('all')

const filtered = computed(() => {
  const text = q.value.trim().toLowerCase()
  return products.value.filter((p) => {
    const okCat = active.value === 'all' ? true : p.category === active.value
    const okText = !text ? true : p.title.toLowerCase().includes(text)
    return okCat && okText
  })
})
</script>

<template>
  <section class='container-page pt-8'>
    <div class='card p-6 md:p-10'>
      <h1 class='text-2xl md:text-3xl font-black'>{{ $t('catalog.title') }}</h1>
      <p class='mt-2 text-slate-600'>{{ $t('catalog.subtitle') }}</p>

      <div class='mt-6 grid gap-3 md:grid-cols-[1fr_auto] items-center'>
        <input
          v-model='q'
          :placeholder='$t("catalog.search")'
          class='h-11 rounded-xl px-3 ring-1 ring-slate-200 focus:outline-none focus:ring-brand-300'
          type='text'
        />

        <div class='flex flex-wrap gap-2 justify-start md:justify-end'>
          <button
            v-for='c in categories'
            :key='c.key'
            type='button'
            class='chip hover:bg-slate-50'
            :class='active === c.key ? "chip-green" : ""'
            @click='active = c.key'
          >
            {{ $t(c.labelKey) }}
          </button>
        </div>
      </div>
    </div>

    <div class='mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4'>
      <ProductCard v-for='p in filtered' :key='p.id' :product='p' />
    </div>
  </section>
</template>
