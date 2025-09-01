<script setup>
import { ref } from 'vue'
import axios from 'axios'

const form = ref({
  name: '',
  email: '',
  message: ''
})
const loading = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const submitForm = async () => {
  loading.value = true
  try {
    await axios.post('https://beexprss.com/contact-us', form.value)
    successMessage.value = '✅ Your message has been sent successfully!'
    errorMessage.value = ''
    form.value = { name: '', email: '', message: '' }
  } catch (err) {
    errorMessage.value = '❌ Failed to send your message. Please try again later.'
    successMessage.value = ''
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container-fluid">
    <div class="row">
      <!-- Sidebar -->
      <div class="col-12 col-md-3 col-lg-2 bg-white border-end vh-auto vh-md-100 p-3 shadow-sm mb-3 mb-md-0">
        <!-- Your sidebar component goes here -->
      </div>

      <!-- Main content -->
      <div class="col-12 col-md-9 col-lg-10 p-3">
        <div class="card shadow-sm rounded-3">
          <div class="card-header bg-white">
            <h5 class="fw-bold">📬 Contact Us</h5>
          </div>
          <div class="card-body">
            <form @submit.prevent="submitForm">
              <div class="mb-3">
                <label for="name" class="form-label">Your Name</label>
                <input v-model="form.name" id="name" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label for="email" class="form-label">Your Email</label>
                <input v-model="form.email" id="email" type="email" class="form-control" required />
              </div>
              <div class="mb-3">
                <label for="message" class="form-label">Your Message</label>
                <textarea v-model="form.message" id="message" class="form-control" rows="4" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary w-100" :disabled="loading">
                {{ loading ? '⏳ Sending...' : '📤 Send Message' }}
              </button>
            </form>
            <div v-if="successMessage" class="alert alert-success mt-3">{{ successMessage }}</div>
            <div v-if="errorMessage" class="alert alert-danger mt-3">{{ errorMessage }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Make card full-width on tablet/mobile */
@media (max-width: 991px) {
  .card {
    width: 100%;
  }
}
textarea.form-control {
  resize: vertical;
}
</style>
