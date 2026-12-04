<script setup>
import { onMounted } from 'vue'
import { RouterView, RouterLink } from 'vue-router'
import { useGuitarStore } from './store/guitars'

const guitarStore = useGuitarStore()

onMounted(() => {
  guitarStore.fetchGuitars()
})
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="container nav-wrap">
        <RouterLink class="brand" to="/">Guitar Shop</RouterLink>

        <nav class="main-nav" aria-label="Main navigation">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/cart">Cart</RouterLink>
        </nav>

        <div class="cart-pill">
          <span>Cart</span>
          <strong>{{ guitarStore.totalItems }}</strong>
        </div>
      </div>
    </header>

    <main class="page-content">
      <RouterView />
    </main>
  </div>
</template>
