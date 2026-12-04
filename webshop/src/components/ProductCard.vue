<script setup>
const props = defineProps({
  guitar: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['add-to-cart'])
</script>

<template>
  <article class="product-card">
    <img :src="guitar.image" :alt="guitar.name" />

    <div class="product-body">
      <div class="product-meta">
        <h3>{{ guitar.name }}</h3>
        <span class="tag">{{ guitar.category }}</span>
      </div>

      <p>{{ guitar.description }}</p>

      <div class="product-meta">
        <span class="price">${{ guitar.price }}</span>
        <span>{{ guitar.brand }}</span>
      </div>

      <button class="primary-btn" @click="emit('add-to-cart', guitar)">
        Add to cart
      </button>
    </div>
  </article>
</template>
