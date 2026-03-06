<template>
  <div class="min-h-dvh bg-slate-50">
    <BrandHeader />
    <main class="pb-14">
      <slot />
    </main>

    <footer class="border-t border-slate-100 bg-white">
      <div class="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div class="font-semibold">{{ $t('footer.rights') }}</div>
        <div class="text-slate-500">{{ $t('contacts.location') }}</div>
      </div>
    </footer>
  </div>
</template>