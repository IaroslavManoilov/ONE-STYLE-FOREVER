<script setup lang="ts">
import type { Lang } from '~/plugins/i18n'

const { $lang } = useNuxtApp()

const isOpen = ref(false)
const options: Array<{ value: Lang; label: string }> = [
  { value: 'ru', label: 'RU' },
  { value: 'ro', label: 'RO' },
  { value: 'en', label: 'EN' },
]

function toggle() { isOpen.value = !isOpen.value }
function close() { isOpen.value = false }
function setLang(v: Lang) { $lang.value = v; close() }
</script>

<template>
  <div class="relative">
    <button class="chip hover:bg-slate-50" type="button" @click="toggle">
      <span>{{ $lang.toUpperCase() }}</span>
      <span class="text-slate-400">▾</span>
    </button>

    <div
      v-if="isOpen"
      class="absolute right-0 z-50 mt-2 w-28 rounded-2xl bg-white ring-1 ring-slate-200 overflow-hidden"
      style="box-shadow: var(--shadow-soft);"
    >
      <button
        v-for="o in options"
        :key="o.value"
        class="w-full px-3 py-2 text-left text-sm hover:bg-slate-50"
        type="button"
        @click="setLang(o.value)"
      >
        {{ o.label }}
      </button>
    </div>
  </div>
</template>