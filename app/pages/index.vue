<script setup lang='ts'>
const { products } = useProducts()
const popular = computed(() => products.value.slice(0, 3))
</script>

<template>
  <section class='container-page pt-8'>
    <div class='card p-6 md:p-10 overflow-hidden'>
      <div class='grid md:grid-cols-2 gap-8 items-center'>

        <div>
          <div class='chip chip-green mb-3'>{{ $t('hero.badge') }}</div>

          <h1 class='text-3xl md:text-5xl font-black tracking-tight'>
            {{ $t('hero.title') }}
          </h1>

          <p class='mt-3 text-slate-600 max-w-xl'>
            {{ $t('hero.subtitle') }}
          </p>

          <div class='mt-6 flex gap-3'>
            <NuxtLink to='/catalog' class='btn-primary'>{{ $t('hero.ctaCatalog') }}</NuxtLink>
            <NuxtLink to='/contacts' class='btn-ghost'>{{ $t('hero.ctaContacts') }}</NuxtLink>
          </div>
        </div>

        <!-- RIGHT: без рамки -->
        <div class='rounded-3xl overflow-hidden bg-white'>
          <img
            src='/images/os13.png'
            alt='One_Style Forever'
            class='w-full h-[260px] md:h-[360px] object-contain'
          />
        </div>

      </div>
    </div>
  </section>

  <section class='container-page mt-10'>
    <div class='flex items-end justify-between gap-4'>
      <h2 class='text-xl font-black'>{{ $t('sections.popular') }}</h2>
      <NuxtLink to='/catalog' class='text-sm text-brand-800 hover:underline font-semibold'>
        {{ $t('nav.catalog') }} →
      </NuxtLink>
    </div>

    <div class='mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4'>
      <ProductCard v-for='p in popular' :key='p.id' :product='p' />
    </div>
  </section>

  <section class='container-page mt-12 pb-10'>
    <div class='card p-6 md:p-10'>
      <h2 class='text-xl md:text-2xl font-black'>{{ $t('sections.why') }}</h2>
      <p class='mt-2 text-slate-600 max-w-3xl'>
        {{ $t('sections.whyText') }}
      </p>

      <div class='mt-6 grid md:grid-cols-3 gap-3'>
        <div class='card p-5'>
          <div class='font-bold'>{{ $t('sections.why1Title') }}</div>
          <div class='text-sm text-slate-600 mt-1'>{{ $t('sections.why1Text') }}</div>
        </div>
        <div class='card p-5'>
          <div class='font-bold'>{{ $t('sections.why2Title') }}</div>
          <div class='text-sm text-slate-600 mt-1'>{{ $t('sections.why2Text') }}</div>
        </div>
        <div class='card p-5'>
          <div class='font-bold'>{{ $t('sections.why3Title') }}</div>
          <div class='text-sm text-slate-600 mt-1'>{{ $t('sections.why3Text') }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
