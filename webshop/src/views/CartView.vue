<script setup>
import { computed } from 'vue'
import { useGuitarStore } from '../store/guitars'

const guitarStore = useGuitarStore()
const cartItems = computed(() => guitarStore.cart)
const totalItems = computed(() => guitarStore.totalItems)
const totalPrice = computed(() => guitarStore.totalPrice)

const increaseQty = (id) => {
  const item = guitarStore.cart.find((entry) => entry.id === id)
  if (item) guitarStore.updateQuantity(id, item.quantity + 1)
}

const decreaseQty = (id) => {
  const item = guitarStore.cart.find((entry) => entry.id === id)
  if (item) guitarStore.updateQuantity(id, item.quantity - 1)
}
</script>

<template>
  <div class="container cart-page">
    <section class="card">
      <div class="section-header">
        <h2>Your cart</h2>
      </div>

      <div v-if="cartItems.length === 0" class="empty-state">
        Your cart is empty. Add a guitar to get started.
      </div>

      <div v-else class="cart-list">
        <div v-for="item in cartItems" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.name" />

          <div>
            <h3>{{ item.name }}</h3>
            <div class="price">${{ item.price }}</div>
            <div class="item-controls">
              <div class="qty-box">
                <button type="button" @click="decreaseQty(item.id)">−</button>
                <span>{{ item.quantity }}</span>
                <button type="button" @click="increaseQty(item.id)">+</button>
              </div>
              <button class="ghost-btn" type="button" @click="guitarStore.removeFromCart(item.id)">
                Remove
              </button>
            </div>
          </div>

          <strong>${{ item.price * item.quantity }}</strong>
        </div>
      </div>
    </section>

    <aside class="card summary-box">
      <h2>Summary</h2>
      <div class="summary-row">
        <span>Items</span>
        <span>{{ totalItems }}</span>
      </div>
      <div class="summary-row">
        <span>Shipping</span>
        <span>Free</span>
      </div>
      <div class="summary-row total">
        <span>Total</span>
        <span>${{ totalPrice }}</span>
      </div>
      <button class="secondary-btn" type="button">Checkout</button>
    </aside>
  </div>
</template>
