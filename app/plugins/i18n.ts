import ru from '../i18n/ru.json'
import ro from '../i18n/ro.json'
import en from '../i18n/en.json'

import type { Ref } from 'vue'

export type Lang = 'ru' | 'ro' | 'en'
type Dict = Record<string, any>

const dicts: Record<Lang, Dict> = { ru: ru as Dict, ro: ro as Dict, en: en as Dict }

function getByPath(obj: any, path: string): any {
  return path.split('.').reduce((acc, k) => (acc && typeof acc === 'object' ? acc[k] : undefined), obj)
}

export default defineNuxtPlugin(() => {
  const lang = useState<Lang>('lang', () => 'ru')

  // client persistence only
  if (import.meta.client) {
    const saved = localStorage.getItem('osf_lang') as Lang | null
    if (saved === 'ru' || saved === 'ro' || saved === 'en') lang.value = saved
    watch(lang, (v) => localStorage.setItem('osf_lang', v))
  }

  const t = (key: string): string => {
    const val = getByPath(dicts[lang.value], key)
    return typeof val === 'string' ? val : key
  }

  return {
    provide: {
      t,
      lang,
    },
  }
})

declare module '#app' {
  interface NuxtApp {
    $t: (key: string) => string
    $lang: Ref<Lang>
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $t: (key: string) => string
    $lang: Ref<Lang>
  }
}