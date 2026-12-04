import axios from 'axios'
import { defineStore } from 'pinia'

export const useGuitarStore = defineStore('guitars', {
  state: () => ({
    guitars: [],
    cart: [],
    loading: false,
    error: null,
  }),

  getters: {
    totalItems: (state) =>
      state.cart.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: (state) =>
      state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
  },

  actions: {
    async fetchGuitars() {
      this.loading = true
      this.error = null

      try {
        const response = await axios.get('http://localhost:3001/guitars')
        this.guitars = response.data
      } catch (error) {
        this.error = 'Unable to load guitars.'
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    addToCart(guitar) {
      const existing = this.cart.find((item) => item.id === guitar.id)

      if (existing) {
        existing.quantity += 1
        return
      }

      this.cart.push({
        id: guitar.id,
        name: guitar.name,
        price: guitar.price,
        image: guitar.image,
        quantity: 1,
      })
    },

    updateQuantity(id, quantity) {
      const item = this.cart.find((entry) => entry.id === id)

      if (!item) return

      if (quantity <= 0) {
        this.cart = this.cart.filter((entry) => entry.id !== id)
        return
      }

      item.quantity = quantity
    },

    removeFromCart(id) {
      this.cart = this.cart.filter((item) => item.id !== id)
    },
  },
})
