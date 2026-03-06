<script setup lang="ts">
const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ (e: 'update:modelValue', v: boolean): void }>()

const { items, count, total, decItem, addItem, removeItem, clear } = useCart()

function close() {
  emit('update:modelValue', false)
}

watch(
  () => props.modelValue,
  (v) => {
    if (v) document.documentElement.style.overflow = 'hidden'
    else document.documentElement.style.overflow = ''
  }
)

onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="fixed inset-0 z-[70]">
      <!-- overlay -->
      <button
        type="button"
        class="absolute inset-0 bg-black/30"
        aria-label="Close cart"
        @click="close"
      />

      <!-- panel -->
      <aside
        class="absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        <div class="p-5 border-b border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div class="text-lg font-black">{{ ('nav.cart') }}</div>
            <div class="text-sm text-slate-500">
              {{ count }} items • {{ total }} MDL
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button
              v-if="count"
              type="button"
              class="chip hover:bg-slate-100"
              @click="clear"
            >
              Clear
            </button>

            <button type="button" class="chip hover:bg-slate-100" @click="close">
              ✕
            </button>
          </div>
        </div>

        <div class="flex-1 overflow-auto p-5">
          <div v-if="!items.length" class="card p-6 text-center">
            <div class="text-lg font-semibold">Cart is empty</div>
            <div class="text-sm text-slate-600 mt-1">Add products to see them here.</div>

            <button class="btn-primary mt-4" type="button" @click="close">
              {{ ('nav.catalog') }}
            </button>
          </div>

          <div v-else class="grid gap-3">
            <div
              v-for="it in items"
              :key="it.product.id"
              class="card p-3 flex gap-3 items-center"
            >
              <div class="h-16 w-20 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                <img
                  :src="it.product.image"
                  :alt="it.product.title"
                  class="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div class="min-w-0 flex-1">
                <div class="font-semibold truncate">{{ it.product.title }}</div>
                <div class="text-sm text-slate-500 mt-0.5">
                  {{ it.product.price }} MDL • qty {{ it.qty }}
                </div>

                <div class="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    class="h-9 w-9 rounded-xl ring-1 ring-slate-200 hover:bg-slate-50"
                    @click="decItem(it.product.id, 1)"
                    aria-label="Decrease"
                  >
                    −
                  </button>

                  <div class="h-9 px-3 rounded-xl bg-slate-50 ring-1 ring-slate-200 grid place-items-center text-sm">
                    {{ it.qty }}
                  </div>

                  <button
                    type="button"
                    class="h-9 w-9 rounded-xl ring-1 ring-slate-200 hover:bg-slate-50"
                    @click="addItem(it.product, 1)"
                    aria-label="Increase"
                  >
                    +
                  </button>

                  <button
                    type="button"
                    class="ml-auto chip hover:bg-slate-100"
                    @click="removeItem(it.product.id)"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- footer -->
        <div class="p-5 border-t border-slate-100">
          <div class="flex items-center justify-between text-sm text-slate-600">
            <div>Total</div>
            <div class="font-bold text-slate-900">{{ total }} MDL</div>
          </div>

          <button
            class="btn-primary mt-3 w-full h-11"
            type="button"
            :disabled="!items.length"
            @click="close"
          >
            Checkout (demo)
          </button>

          <div class="text-xs text-slate-400 mt-2">
            * Сейчас это демо-корзина (без оплаты). Потом подключим оплату/заказ.
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>