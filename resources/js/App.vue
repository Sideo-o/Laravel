<template>
  <div id="app">
    <!-- Navigation -->
    <nav style="background: #1e293b; position: sticky; top: 0; z-index: 50; box-shadow: 0 1px 3px rgba(0,0,0,0.3); border-bottom: 1px solid #334155;">
      <div style="max-width: 80rem; margin: 0 auto; padding: 1rem 1.5rem; display: flex; justify-content: space-between; align-items: center;">
        <router-link to="/" style="font-size: 1.5rem; font-weight: bold; color: #22c55e; text-decoration: none;">⚡ G-Shop</router-link>
        <div style="display: flex; gap: 2rem; align-items: center;">
          <router-link to="/" style="color: #cbd5e1; text-decoration: none; font-weight: 500;">Home</router-link>
          <router-link to="/products" style="color: #cbd5e1; text-decoration: none; font-weight: 500;">Products</router-link>
          <router-link to="/about" style="color: #cbd5e1; text-decoration: none; font-weight: 500;">About</router-link>
          <router-link to="/contact" style="color: #cbd5e1; text-decoration: none; font-weight: 500;">Contact</router-link>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main style="flex: 1;">
      <router-view></router-view>
    </main>

    <!-- Footer -->
    <footer style="background: #0f172a; color: #cbd5e1; padding: 4rem 1.5rem; margin-top: 4rem; border-top: 1px solid #334155;">
      <div style="max-width: 80rem; margin: 0 auto;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 3rem; margin-bottom: 3rem;">
          <div>
            <h4 style="font-size: 1.125rem; font-weight: bold; margin-bottom: 1rem; color: #22c55e;">About G-Shop</h4>
            <p style="color: #94a3b8; line-height: 1.5;">Your trusted GPU retailer for gaming and content creation at competitive prices.</p>
          </div>
          <div>
            <h4 style="font-size: 1.125rem; font-weight: bold; margin-bottom: 1rem; color: #22c55e;">Explore</h4>
            <ul style="list-style: none; padding: 0;">
              <li style="margin-bottom: 0.5rem;"><router-link to="/products" style="color: #94a3b8; text-decoration: none;">Products</router-link></li>
              <li style="margin-bottom: 0.5rem;"><router-link to="/about" style="color: #94a3b8; text-decoration: none;">About Us</router-link></li>
              <li><router-link to="/contact" style="color: #94a3b8; text-decoration: none;">Contact</router-link></li>
            </ul>
          </div>
          <div>
            <h4 style="font-size: 1.125rem; font-weight: bold; margin-bottom: 1rem; color: #22c55e;">Support</h4>
            <ul style="list-style: none; padding: 0;">
              <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #94a3b8; text-decoration: none;">Help Center</a></li>
              <li style="margin-bottom: 0.5rem;"><a href="#" style="color: #94a3b8; text-decoration: none;">Shipping Info</a></li>
              <li><a href="#" style="color: #94a3b8; text-decoration: none;">Returns</a></li>
            </ul>
          </div>
          <div>
            <h4 style="font-size: 1.125rem; font-weight: bold; margin-bottom: 1rem; color: #22c55e;">Contact</h4>
            <p style="color: #94a3b8; margin-bottom: 0.5rem;">📧 info@gshop.com</p>
            <p style="color: #94a3b8;">📞 +1 (555) 123-4567</p>
          </div>
        </div>
        <div style="border-top: 1px solid #334155; padding-top: 2rem; text-align: center; color: #64748b;">
          <p>&copy; 2025 G-Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: white;
}

body {
  font-family: 'Instrument Sans', ui-sans-serif, system-ui, sans-serif;
}
</style>
