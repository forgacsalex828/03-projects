<script setup>
import { storeToRefs } from 'pinia'
import ProductCard from '../components/ProductCard.vue'
import { useGuitarStore } from '../store/guitars'

const guitarStore = useGuitarStore()
const { guitars, loading, error } = storeToRefs(guitarStore)

const addToCart = (guitar) => guitarStore.addToCart(guitar)
</script>

<template>
  <div class="container">
    <section class="hero">
      <h1>Find your next tone.</h1>
      <p>
        Premium electric and acoustic guitars built for players who want sound,
        feel, and stage presence in one instrument.
      </p>
    </section>

    <section class="section">
      <div class="section-header">
        <h2>Collection</h2>
      </div>

      <div v-if="loading" class="empty-state">Loading guitars...</div>
      <div v-else-if="error" class="status">{{ error }}</div>

      <div v-else class="products-grid">
        <ProductCard
          v-for="guitar in guitars"
          :key="guitar.id"
          :guitar="guitar"
          @add-to-cart="addToCart"
        />
      </div>
    </section>
  </div>
</template>
