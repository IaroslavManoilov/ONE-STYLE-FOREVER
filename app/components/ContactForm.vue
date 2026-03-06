<script setup lang='ts'>
const { plugins } = useNuxtApp()

const name = ref('')
const email = ref('')
const message = ref('')
const isSent = ref(false)
const error = ref<string | null>(null)

function validateEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

async function submit() {
  error.value = null
  if (!name.value.trim()) { error.value = $t('form.errName'); return }
  if (!validateEmail(email.value.trim())) { error.value = $t('form.errEmail'); return }
  if (!message.value.trim()) { error.value = $t('form.errMessage'); return }

  isSent.value = true
  setTimeout(() => {
    name.value = ''
    email.value = ''
    message.value = ''
  }, 300)
}
</script>

<template>
  <div class='card p-6'>
    <h3 class='text-lg font-bold'>{{ $t('contacts.formTitle') }}</h3>
    <p class='text-sm text-slate-600 mt-1'>{{ $t('contacts.subtitle') }}</p>

    <div v-if='isSent' class='mt-4 rounded-2xl p-4 ring-1 ring-brand-200' style='background: #ecfdf5;'>
      <div class='font-semibold'>{{ $t('contacts.sentTitle') }}</div>
      <div class='text-sm text-slate-700 mt-1'>{{ $t('contacts.sentText') }}</div>
    </div>

    <form class='mt-4 grid gap-3' @submit.prevent='submit'>
      <div class='grid gap-1'>
        <label class='text-sm text-slate-700'>{{ $t('contacts.name') }}</label>
        <input v-model='name' class='h-11 rounded-xl px-3 ring-1 ring-slate-200 focus:outline-none focus:ring-brand-300' type='text' />
      </div>

      <div class='grid gap-1'>
        <label class='text-sm text-slate-700'>{{ $t('contacts.email') }}</label>
        <input v-model='email' class='h-11 rounded-xl px-3 ring-1 ring-slate-200 focus:outline-none focus:ring-brand-300' type='email' />
      </div>

      <div class='grid gap-1'>
        <label class='text-sm text-slate-700'>{{ $t('contacts.message') }}</label>
        <textarea v-model='message' rows='5' class='rounded-xl px-3 py-2 ring-1 ring-slate-200 focus:outline-none focus:ring-brand-300'></textarea>
      </div>

      <div v-if='error' class='text-sm text-red-600'>{{ error }}</div>

      <button class='btn-primary h-11' type='submit'>
        {{ $t('contacts.send') }}
      </button>
    </form>
  </div>
</template>
