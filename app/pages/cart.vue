<script setup lang='ts'>
const { items, total, count, add, dec, remove, clear } = useCart()

function goCatalog() {
  navigateTo('/catalog')
}
</script>

<template>
  <section class='container-page pt-8 pb-12'>
    <div class='flex items-end justify-between gap-3'>
      <div>
        <h1 class='text-2xl md:text-3xl font-black'>{{ $t('cart.title') }}</h1>
        <p class='text-slate-600 mt-2'>{{ $t('cart.items') }}: <b>{{ count }}</b></p>
      </div>

      <button v-if='count > 0' class='btn-ghost h-10 px-4' type='button' @click='clear'>
        {{ $t('cart.clear') }}
      </button>
    </div>

    <div v-if='count === 0' class='card p-8 mt-6 text-center'>
      <div class='text-lg font-bold'>{{ $t('cart.emptyTitle') }}</div>
      <p class='text-slate-600 mt-2'>{{ $t('cart.emptyText') }}</p>
      <button class='btn-primary mt-5' type='button' @click='goCatalog'>{{ $t('cart.goCatalog') }}</button>
    </div>

    <div v-else class='grid lg:grid-cols-[1fr_360px] gap-4 mt-6'>
      <div class='card p-4 md:p-6'>
        <div class='grid gap-3'>
          <div v-for='it in items' :key='it.product.id' class='rounded-2xl ring-1 ring-slate-200 p-4 flex gap-4 items-center'>
            <div class='h-16 w-16 rounded-2xl bg-slate-50 grid place-items-center overflow-hidden ring-1 ring-slate-200'>
              <img :src='it.product.image' :alt='it.product.title' class='h-14 w-14 object-contain' />
            </div>

            <div class='flex-1'>
              <div class='font-bold'>{{ it.product.title }}</div>
              <div class='text-sm text-slate-600 mt-1'>{{ it.product.price }} {{ $t('cart.perItem') }}</div>
            </div>

            <div class='flex items-center gap-2'>
              <button class='btn-icon' type='button' @click='dec(it.product.id)'>–</button>
              <div class='min-w-8 text-center font-bold'>{{ it.qty }}</div>
              <button class='btn-icon' type='button' @click='add(it.product, 1)'>+</button>
            </div>

            <div class='text-right min-w-28'>
              <div class='text-xs text-slate-500'>{{ $t('cart.sum') }}</div>
              <div class='font-black'>{{ it.qty * it.product.price }} MDL</div>
              <button class='text-xs text-red-600 hover:underline mt-1' type='button' @click='remove(it.product.id)'>
                {{ $t('cart.remove') }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <aside class='card p-6 h-fit'>
        <div class='text-lg font-black'>{{ $t('cart.totalTitle') }}</div>
        <div class='mt-3 flex items-center justify-between'>
          <div class='text-slate-600'>{{ $t('cart.payable') }}</div>
          <div class='text-2xl font-black'>{{ total }} MDL</div>
        </div>

        <button class='btn-primary w-full mt-5' type='button'>
          {{ $t('cart.checkout') }}
        </button>

        <div class='text-xs text-slate-500 mt-3'>
          {{ $t('cart.note') }}
        </div>
      </aside>
    </div>
  </section>
</template>
