<template>
  <div style="background: #0f172a; color: #e0e0e0;">
    <!-- Hero Section -->
    <section style="background: linear-gradient(to right, #0f172a, #1e293b); color: white; padding: 6rem 1.5rem; text-align: center;">
      <div style="max-width: 40rem; margin: 0 auto;">
        <h1 style="font-size: 3.5rem; font-weight: bold; margin-bottom: 1.5rem; color: white;">⚡ G-Shop - GPU Gaming</h1>
        <p style="font-size: 1.125rem; color: #cbd5e1; margin-bottom: 2rem;">Your ultimate destination for high-performance graphics cards. RTX, AMD, and premium GPUs for gaming and content creation.</p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <router-link 
            to="/products" 
            style="padding: 1rem 2rem; background: #22c55e; color: #000; border-radius: 0.5rem; text-decoration: none; font-weight: 600; cursor: pointer;"
          >
            🛍️ Shop GPUs
          </router-link>
          <router-link 
            to="/about" 
            style="padding: 1rem 2rem; border: 2px solid #22c55e; color: #22c55e; border-radius: 0.5rem; text-decoration: none; font-weight: 600; cursor: pointer; background: transparent;"
          >
            📖 Learn More
          </router-link>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section style="padding: 3rem 1.5rem; background: #1e293b;">
      <div style="max-width: 80rem; margin: 0 auto;">
        <h2 style="font-size: 2rem; font-weight: bold; text-align: center; color: #22c55e; margin-bottom: 4rem;">Why Choose G-Shop?</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
          <div style="padding: 2rem; border-radius: 0.5rem; background: #1e293b; box-shadow: 0 1px 3px rgba(0,0,0,0.5); border-left: 4px solid #22c55e;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">⚡</div>
            <h3 style="font-size: 1.5rem; font-weight: bold; color: #22c55e; margin-bottom: 0.75rem;">High Performance</h3>
            <p style="color: #cbd5e1;">Extreme gaming performance with the latest GPUs from NVIDIA and AMD.</p>
          </div>
          <div style="padding: 2rem; border-radius: 0.5rem; background: #1e293b; box-shadow: 0 1px 3px rgba(0,0,0,0.5); border-left: 4px solid #22c55e;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">💰</div>
            <h3 style="font-size: 1.5rem; font-weight: bold; color: #22c55e; margin-bottom: 0.75rem;">Competitive Pricing</h3>
            <p style="color: #cbd5e1;">Best prices for premium GPUs in the market with regular discounts.</p>
          </div>
          <div style="padding: 2rem; border-radius: 0.5rem; background: #1e293b; box-shadow: 0 1px 3px rgba(0,0,0,0.5); border-left: 4px solid #22c55e;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">🛡️</div>
            <h3 style="font-size: 1.5rem; font-weight: bold; color: #22c55e; margin-bottom: 0.75rem;">Authentic Products</h3>
            <p style="color: #cbd5e1;">100% authentic GPUs with warranty and complete buyer protection.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section style="padding: 2rem 1.5rem; background: linear-gradient(to right, #0f172a, #1e293b); color: white;">
      <div style="max-width: 80rem; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 2rem; text-align: center;">
        <div>
          <p style="font-size: 2.5rem; font-weight: bold; color: #22c55e; margin-bottom: 0.5rem;">5K+</p>
          <p style="color: #cbd5e1;">Gamers Satisfied</p>
        </div>
        <div>
          <p style="font-size: 2.5rem; font-weight: bold; color: #22c55e; margin-bottom: 0.5rem;">50+</p>
          <p style="color: #cbd5e1;">GPU Models</p>
        </div>
        <div>
          <p style="font-size: 2.5rem; font-weight: bold; color: #22c55e; margin-bottom: 0.5rem;">48h</p>
          <p style="color: #cbd5e1;">Average Delivery</p>
        </div>
        <div>
          <p style="font-size: 2.5rem; font-weight: bold; color: #22c55e; margin-bottom: 0.5rem;">4.9⭐</p>
          <p style="color: #cbd5e1;">Customer Rating</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section style="padding: 3rem 1.5rem; background: linear-gradient(to right, #0f172a, #1e293b); color: white; text-align: center;">
      <div style="max-width: 40rem; margin: 0 auto;">
        <h2 style="font-size: 2rem; font-weight: bold; margin-bottom: 1.5rem;">Ready to Upgrade Your Gaming?</h2>
        <p style="font-size: 1.125rem; color: #cbd5e1; margin-bottom: 2rem;">Browse our amazing GPU collection and find exactly what you need for the ultimate gaming experience.</p>
        <router-link 
          to="/products" 
          style="display: inline-block; padding: 1rem 2.5rem; background: #22c55e; color: #000; border-radius: 0.5rem; text-decoration: none; font-weight: bold; cursor: pointer;"
        >
          Start Shopping Now →
        </router-link>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section style="padding: 3rem 1.5rem; background: #1e293b;">
      <div style="max-width: 40rem; margin: 0 auto; text-align: center;">
        <h2 style="font-size: 1.875rem; font-weight: bold; color: #22c55e; margin-bottom: 1rem;">Stay Updated</h2>
        <p style="color: #cbd5e1; margin-bottom: 2rem;">Get exclusive offers and new GPU announcements straight to your inbox</p>
        <div style="display: flex; gap: 0.5rem;">
          <input 
            type="email" 
            placeholder="Enter your email" 
            style="flex: 1; padding: 0.75rem 1.5rem; border: 1px solid #334155; border-radius: 0.5rem; font-size: 1rem; background: #0f172a; color: #e0e0e0;"
          />
          <button style="padding: 0.75rem 2rem; background: #22c55e; color: #000; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
}
</script>

<style scoped>
</style>
