<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <header class="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-100">
    <div class="container-page py-3 flex items-center justify-between gap-3">

      <!-- LEFT: logo -->
      <NuxtLink to="/" class="flex items-center gap-3">
        <div
          class="h-12 w-12 rounded-2xl bg-white ring-1 ring-slate-200 grid place-items-center overflow-hidden"
          style="box-shadow: var(--shadow-soft);"
        >
          <img src="/images/os11.png" alt="One_Style logo" class="h-10 w-10 object-contain" />
        </div>

        <div class="leading-tight">
          <div class="text-sm font-extrabold tracking-wide">ONE_STYLE</div>
          <div class="text-xs text-slate-500 -mt-0.5">FOREVER</div>
        </div>
      </NuxtLink>

      <!-- CENTER NAV (bigger) -->
      <nav class="hidden md:flex items-center gap-2">
        <NuxtLink
          to="/"
          class="chip hover:bg-slate-50 px-4 py-2 text-sm"
          :class="route.path === '/' ? 'chip-green' : ''"
        >
          {{ $t('nav.home') }}
        </NuxtLink>

        <NuxtLink
          to="/about"
          class="chip hover:bg-slate-50 px-4 py-2 text-sm"
          :class="route.path === '/about' ? 'chip-green' : ''"
        >
          {{ $t('nav.about') }}
        </NuxtLink>

        <NuxtLink
          to="/contacts"
          class="chip hover:bg-slate-50 px-4 py-2 text-sm"
          :class="route.path === '/contacts' ? 'chip-green' : ''"
        >
          {{ $t('nav.contacts') }}
        </NuxtLink>
      </nav>

      <!-- RIGHT -->
      <div class="flex items-center gap-2">
        <NuxtLink to="/catalog" class="btn-primary h-10 px-5 hidden sm:inline-flex">
          {{ $t('nav.catalog') }}
        </NuxtLink>

        <CartButton />
        <LangSwitch />
      </div>

    </div>
  </header>
</template>
