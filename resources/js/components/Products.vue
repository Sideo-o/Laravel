<template>
  <div style="background: #0f172a; color: #e0e0e0;">
    <section style="background: linear-gradient(to right, #0f172a, #1e293b); color: white; padding: 3rem 1.5rem;">
      <div style="max-width: 80rem; margin: 0 auto;">
        <h1 style="font-size: 2.5rem; font-weight: bold; margin-bottom: 1rem;">G-Shop GPU Collection</h1>
        <p style="font-size: 1.125rem; color: #dbeafe;">Browse our premium selection of high-performance graphics cards</p>
      </div>
    </section>

    <section style="max-width: 80rem; margin: 0 auto; padding: 3rem 1.5rem;">
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;">
        <div v-for="product in products" :key="product.id" style="background: #1e293b; border-radius: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.5); overflow: hidden;">
          <div style="height: 14rem; background: linear-gradient(to bottom right, #0f172a, #1e293b); display: flex; align-items: center; justify-content: center; position: relative; font-size: 4rem;">
            {{ product.icon }}
            <div style="position: absolute; top: 1rem; right: 1rem; background: #ff006e; color: white; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.875rem; font-weight: bold;">-15%</div>
          </div>
          <div style="padding: 1.5rem;">
            <h3 style="font-size: 1.25rem; font-weight: bold; color: #00d4ff; margin-bottom: 0.5rem;">{{ product.name }}</h3>
            <p style="color: #a0a0a0; margin-bottom: 1rem; font-size: 0.875rem;">{{ product.description }}</p>
            <div style="margin-bottom: 1rem;">
              <span style="font-size: 1.875rem; font-weight: bold; color: #00d4ff;">${{ product.price }}</span>
              <span style="color: #666; text-decoration: line-through; margin-left: 0.5rem; font-size: 1.125rem;">${{ (product.price * 1.18).toFixed(2) }}</span>
            </div>
            <div style="display: flex; gap: 0.75rem;">
              <button style="flex: 1; padding: 0.75rem; background: linear-gradient(to right, #22c55e, #16a34a); color: #000; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">🛒 Add</button>
              <button style="padding: 0.75rem 1rem; border: 2px solid #22c55e; color: #22c55e; border-radius: 0.5rem; cursor: pointer; background: #1e293b; font-weight: 600;">❤️</button>
            </div>
            <div style="margin-top: 1rem; display: flex; align-items: center; gap: 0.25rem; font-size: 0.875rem;">
              <span style="color: #fbbf24;">⭐⭐⭐⭐⭐</span>
              <span style="color: #a0a0a0;">({{ 40 + product.id * 5 }} reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section style="background: linear-gradient(to right, #1a1a2e, #16213e, #1a1a2e); color: white; padding: 2rem 1.5rem; margin: 2rem 1.5rem; border-radius: 1rem; text-align: center; max-width: 80rem; margin-left: auto; margin-right: auto;">
      <h3 style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.5rem;">🎉 Special Offer</h3>
      <p style="font-size: 1.125rem; margin-bottom: 1rem;">Get 20% off on your first order with code WELCOME20</p>
      <button style="padding: 0.75rem 2rem; background: #00d4ff; color: #000; border: none; border-radius: 9999px; cursor: pointer; font-weight: bold;">Shop Now</button>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Products',
  data() {
    return {
      products: [
        {
          id: 1,
          name: 'RTX 4090',
          description: 'Ultimate gaming powerhouse with 24GB GDDR6X memory',
          price: 1899.99,
          icon: '🎮'
        },
        {
          id: 2,
          name: 'RTX 4080',
          description: 'High-end performance for 4K gaming and content creation',
          price: 1199.99,
          icon: '🎮'
        },
        {
          id: 3,
          name: 'RTX 4070 Ti',
          description: 'Excellent balance of performance and price',
          price: 799.99,
          icon: '🎮'
        },
        {
          id: 4,
          name: 'RTX 4070',
          description: 'Mid-range GPU for 1440p gaming at high settings',
          price: 599.99,
          icon: '🎮'
        },
        {
          id: 5,
          name: 'RTX 4060 Ti',
          description: 'Budget-friendly 1080p and 1440p gaming',
          price: 399.99,
          icon: '🎮'
        },
        {
          id: 6,
          name: 'RX 7900 XTX',
          description: 'AMD flagship for competitive gaming performance',
          price: 949.99,
          icon: '🎮'
        }
      ]
    }
  }
}
</script>

<style scoped>
</style>
