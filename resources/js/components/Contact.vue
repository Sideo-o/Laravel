<template>
  <div style="background: #0f172a; color: #e0e0e0;">
    <!-- Header -->
    <section style="background: linear-gradient(to right, #0f172a, #1e293b); color: white; padding: 3rem 1.5rem;">
      <div style="max-width: 80rem; margin: 0 auto;">
        <h1 style="font-size: 2.5rem; font-weight: bold; margin-bottom: 1rem;">Get In Touch</h1>
        <p style="font-size: 1.125rem; color: #dbeafe;">We'd love to hear from you. Send us a message today!</p>
      </div>
    </section>

    <!-- Contact Section -->
    <section style="max-width: 80rem; margin: 0 auto; padding: 3rem 1.5rem;">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
        <!-- Contact Form -->
        <div style="background: #1e293b; border-radius: 1rem; box-shadow: 0 4px 6px rgba(0,0,0,0.5); padding: 2.5rem;">
          <h2 style="font-size: 1.875rem; font-weight: bold; color: #22c55e; margin-bottom: 2rem;">Send us a Message</h2>
          <form @submit.prevent="submitForm" style="display: flex; flex-direction: column; gap: 1.5rem;">
            <div>
              <label style="display: block; color: #a0a0a0; font-weight: 600; margin-bottom: 0.75rem;">Your Name</label>
              <input 
                v-model="form.name"
                type="text" 
                placeholder="John Doe"
                required
                style="width: 100%; padding: 0.75rem 1.25rem; border: 2px solid #333; border-radius: 0.5rem; font-size: 1rem; background: #0f3460; color: #e0e0e0;"
              />
            </div>
            <div>
              <label style="display: block; color: #a0a0a0; font-weight: 600; margin-bottom: 0.75rem;">Email Address</label>
              <input 
                v-model="form.email"
                type="email" 
                placeholder="john@example.com"
                required
                style="width: 100%; padding: 0.75rem 1.25rem; border: 2px solid #333; border-radius: 0.5rem; font-size: 1rem; background: #0f3460; color: #e0e0e0;"
              />
            </div>
            <div>
              <label style="display: block; color: #a0a0a0; font-weight: 600; margin-bottom: 0.75rem;">Phone Number</label>
              <input 
                v-model="form.phone"
                type="tel" 
                placeholder="+1 (555) 123-4567"
                style="width: 100%; padding: 0.75rem 1.25rem; border: 2px solid #333; border-radius: 0.5rem; font-size: 1rem; background: #0f3460; color: #e0e0e0;"
              />
            </div>
            <div>
              <label style="display: block; color: #a0a0a0; font-weight: 600; margin-bottom: 0.75rem;">Subject</label>
              <input 
                v-model="form.subject"
                type="text" 
                placeholder="What is this about?"
                required
                style="width: 100%; padding: 0.75rem 1.25rem; border: 2px solid #333; border-radius: 0.5rem; font-size: 1rem; background: #0f3460; color: #e0e0e0;"
              />
            </div>
            <div>
              <label style="display: block; color: #a0a0a0; font-weight: 600; margin-bottom: 0.75rem;">Message</label>
              <textarea 
                v-model="form.message"
                placeholder="Tell us more about your inquiry..."
                required
                style="width: 100%; padding: 0.75rem 1.25rem; border: 2px solid #333; border-radius: 0.5rem; font-size: 1rem; min-height: 10rem; font-family: inherit; background: #0f3460; color: #e0e0e0;"
              ></textarea>
            </div>
            <button 
              type="submit" 
              style="padding: 1rem 1.5rem; background: linear-gradient(to right, #22c55e, #16a34a); color: #000; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600; font-size: 1rem; transition: box-shadow 0.3s ease;"
            >
              ✉️ Send Message
            </button>
            <div v-if="submitMessage" style="padding: 1rem; border-radius: 0.5rem; text-align: center; font-weight: 600; background: #dcfce7; color: #166534;">
              {{ submitMessage.text }}
            </div>
          </form>
        </div>

        <!-- Contact Information -->
        <div>
          <h2 style="font-size: 1.875rem; font-weight: bold; color: #22c55e; margin-bottom: 2.5rem;">Contact Information</h2>
          
          <div style="display: flex; flex-direction: column; gap: 1.5rem; margin-bottom: 2rem;">
            <div style="background: #1e293b; border-radius: 1rem; padding: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.5); border-left: 4px solid #22c55e;">
              <div style="display: flex; align-items: flex-start;">
                <div style="font-size: 2.5rem; margin-right: 1rem;">📍</div>
                <div>
                  <h3 style="font-size: 1.125rem; font-weight: bold; color: #22c55e; margin-bottom: 0.5rem;">Office Address</h3>
                  <p style="color: #a0a0a0; line-height: 1.6;">123 Business Street<br/>New York, NY 10001<br/>United States</p>
                </div>
              </div>
            </div>

            <div style="background: #1e293b; border-radius: 1rem; padding: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.5); border-left: 4px solid #22c55e;">
              <div style="display: flex; align-items: flex-start;">
                <div style="font-size: 2.5rem; margin-right: 1rem;">📞</div>
                <div>
                  <h3 style="font-size: 1.125rem; font-weight: bold; color: #22c55e; margin-bottom: 0.5rem;">Phone Number</h3>
                  <p style="color: #a0a0a0; line-height: 1.6;">+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
                </div>
              </div>
            </div>

            <div style="background: #1e293b; border-radius: 1rem; padding: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.5); border-left: 4px solid #22c55e;">
              <div style="display: flex; align-items: flex-start;">
                <div style="font-size: 2.5rem; margin-right: 1rem;">📧</div>
                <div>
                  <h3 style="font-size: 1.125rem; font-weight: bold; color: #22c55e; margin-bottom: 0.5rem;">Email Address</h3>
                  <p style="color: #a0a0a0; line-height: 1.6;">support@gshop.com<br/>info@gshop.com</p>
                </div>
              </div>
            </div>

            <div style="background: #1e293b; border-radius: 1rem; padding: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.5); border-left: 4px solid #22c55e;">
              <div style="display: flex; align-items: flex-start;">
                <div style="font-size: 2.5rem; margin-right: 1rem;">⏰</div>
                <div>
                  <h3 style="font-size: 1.125rem; font-weight: bold; color: #22c55e; margin-bottom: 0.5rem;">Business Hours</h3>
                  <p style="color: #a0a0a0; line-height: 1.6;">Monday - Friday: 9AM - 6PM EST<br/>Saturday: 10AM - 4PM EST<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div style="background: linear-gradient(to right, #0f172a, #1e293b); border-radius: 1rem; padding: 2rem; color: white; border: 2px solid #22c55e;">
            <h3 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 0.75rem; color: #22c55e;">⚡ Quick Response</h3>
            <p style="color: #a0a0a0; margin-bottom: 1.5rem;">We typically respond to inquiries within 24 hours during business days.</p>
            <div style="display: flex; gap: 1rem;">
              <a href="#" style="width: 3rem; height: 3rem; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; color: white; font-size: 1.25rem;">👍</a>
              <a href="#" style="width: 3rem; height: 3rem; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; color: white; font-size: 1.25rem;">🐦</a>
              <a href="#" style="width: 3rem; height: 3rem; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; text-decoration: none; color: white; font-size: 1.25rem;">in</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section style="background: #1e293b; padding: 3rem 1.5rem;">
      <div style="max-width: 40rem; margin: 0 auto;">
        <h2 style="font-size: 2rem; font-weight: bold; color: #22c55e; margin-bottom: 3rem; text-align: center;">Frequently Asked Questions</h2>
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <details style="background: #1e293b; border-radius: 0.5rem; padding: 1.5rem; cursor: pointer; border: 1px solid #334155;">
            <summary style="font-weight: 600; color: #22c55e; font-size: 1rem;">How long does shipping take?</summary>
            <p style="color: #a0a0a0; margin-top: 1rem; line-height: 1.6;">Standard shipping takes 2-5 business days. Express shipping is available for 1-2 business days.</p>
          </details>
          <details style="background: #1e293b; border-radius: 0.5rem; padding: 1.5rem; cursor: pointer; border: 1px solid #334155;">
            <summary style="font-weight: 600; color: #22c55e; font-size: 1rem;">What is your return policy?</summary>
            <p style="color: #a0a0a0; margin-top: 1rem; line-height: 1.6;">We offer 30-day returns for all items in original condition. Refunds are processed within 5-7 business days.</p>
          </details>
          <details style="background: #1e293b; border-radius: 0.5rem; padding: 1.5rem; cursor: pointer; border: 1px solid #334155;">
            <summary style="font-weight: 600; color: #22c55e; font-size: 1rem;">Do you offer international shipping?</summary>
            <p style="color: #a0a0a0; margin-top: 1rem; line-height: 1.6;">Yes, we ship to over 100 countries worldwide. International shipping rates and times vary by location.</p>
          </details>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Contact',
  data() {
    return {
      form: {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      },
      submitMessage: null
    }
  },
  methods: {
    submitForm() {
      this.submitMessage = {
        type: 'success',
        text: '✅ Thank you! Your message has been sent successfully. We will get back to you within 24 hours.'
      };
      
      this.form = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      };

      setTimeout(() => {
        this.submitMessage = null;
      }, 5000);
    }
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

details summary::-webkit-details-marker {
  display: none;
}

details summary::before {
  content: '▶ ';
  display: inline-block;
  margin-right: 8px;
  transition: transform 0.3s ease;
  font-weight: bold;
}

details[open] summary::before {
  transform: rotate(90deg);
}
</style>
