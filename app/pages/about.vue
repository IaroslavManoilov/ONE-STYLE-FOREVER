<script setup lang="ts">
function goContacts() { navigateTo("/contacts") }
function goCatalog() { navigateTo("/catalog") }
</script>

<template>
  <section class="container-page pt-8 pb-12">
    <div class="card p-6 md:p-10">
      <div class="flex flex-col lg:flex-row gap-8 items-start">

        <div class="flex-1">
          <div class="chip chip-green mb-3">{{ $t("about.badge") }}</div>

          <h1 class="text-2xl md:text-4xl font-black tracking-tight">
            {{ $t("about.title") }}
          </h1>

          <p class="mt-4 text-slate-600 text-base md:text-lg leading-relaxed">
            {{ $t("about.intro") }}
          </p>

          <div class="mt-6 grid md:grid-cols-3 gap-3">
            <div class="card p-5">
              <div class="font-black">{{ $t("about.cards.c1Title") }}</div>
              <div class="text-sm text-slate-600 mt-1">{{ $t("about.cards.c1Text") }}</div>
            </div>

            <div class="card p-5">
              <div class="font-black">{{ $t("about.cards.c2Title") }}</div>
              <div class="text-sm text-slate-600 mt-1">{{ $t("about.cards.c2Text") }}</div>
            </div>

            <div class="card p-5">
              <div class="font-black">{{ $t("about.cards.c3Title") }}</div>
              <div class="text-sm text-slate-600 mt-1">{{ $t("about.cards.c3Text") }}</div>
            </div>
          </div>

          <div class="mt-8 flex flex-wrap gap-3">
            <button class="btn-primary" type="button" @click="goCatalog">
              {{ $t("about.ctaCatalog") }}
            </button>
            <button class="btn-ghost" type="button" @click="goContacts">
              {{ $t("about.ctaContacts") }}
            </button>
          </div>
        </div>

        <aside class="w-full lg:w-[420px]">
          <div class="card p-6">
            <div class="flex items-center gap-3">
              <div
                class="h-12 w-12 rounded-2xl bg-white ring-1 ring-slate-200 grid place-items-center overflow-hidden"
                style="box-shadow: var(--shadow-soft);"
              >
                <img src="/images/os11.png" alt="OS" class="h-10 w-10 object-contain" />
              </div>

              <div>
                <div class="font-black text-lg">{{ $t("about.founder.title") }}</div>
                <div class="text-sm text-slate-600">{{ $t("about.founder.name") }}</div>
              </div>
            </div>

            <p class="mt-4 text-slate-600 leading-relaxed">
              {{ $t("about.founder.story") }}
            </p>

            <div class="mt-5 rounded-2xl p-4 ring-1 ring-brand-200" style="background:#ecfdf5;">
              <div class="font-black">{{ $t("about.contactBox.title") }}</div>
              <div class="text-sm text-slate-700 mt-1">{{ $t("about.contactBox.text") }}</div>

              <button class="btn-primary w-full mt-4" type="button" @click="goContacts">
                {{ $t("about.contactBox.button") }}
              </button>
            </div>

            <div class="mt-4 text-xs text-slate-500">
              {{ $t("about.note") }}
            </div>
          </div>
        </aside>

      </div>
    </div>
  </section>
</template>