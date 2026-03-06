<script setup lang='ts'>
const { count } = useCart()
</script>

<template>
  <NuxtLink to='/cart' class='btn-icon relative' aria-label='Cart'>
    <!-- simple cart icon -->
    <svg width='18' height='18' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <path d='M7 7h14l-2 8H9L7 7Z' stroke='currentColor' stroke-width='1.8' stroke-linejoin='round'/>
      <path d='M7 7 6.2 4H3' stroke='currentColor' stroke-width='1.8' stroke-linecap='round'/>
      <path d='M9 19a1 1 0 1 0 0.001 0Z' stroke='currentColor' stroke-width='2'/>
      <path d='M18 19a1 1 0 1 0 0.001 0Z' stroke='currentColor' stroke-width='2'/>
    </svg>

    <span v-if='count > 0' class='badge'>{{ count }}</span>
  </NuxtLink>
</template>