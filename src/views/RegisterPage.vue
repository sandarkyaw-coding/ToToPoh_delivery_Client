<script setup>
import { ref } from "vue"
import axios from "axios"
import { useRouter } from "vue-router"

// import logo properly
import logo from "../assets/logo-removebg.png"

const router = useRouter()

const form = ref({
  name: "",
  email: "",
  phone: "",
  password: "",
  password_confirmation: ""
})

const loading = ref(false)
const successMessage = ref("")
const errorMessage = ref("")

const clearMessages = () => {
  successMessage.value = ""
  errorMessage.value = ""
}

const register = async () => {
  loading.value = true
  try {
    const res = await axios.post("http://localhost:8000/api/user/register", form.value)

    localStorage.setItem("authToken", res.data.token)

    successMessage.value = "✅ Registration successful! Redirecting..."
    errorMessage.value = ""

    setTimeout(() => router.push("/customer-portal/dashboard"), 1500)
  } catch (err) {
    errorMessage.value = err.response?.data?.message || err.message || "Failed to register."
    successMessage.value = ""
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="d-flex align-items-center justify-content-center min-vh-100 bg-light">
    <div class="card shadow-lg rounded-4" style="width: 400px;">
      <div class="card-body">
        <!-- Logo -->
        <div class="logo text-center mb-3">
          <img :src="logo" alt="App Logo" class="logo-img" />
        </div>

        <h3 class="text-center mb-3 fw-bold">To To Poh Delivery</h3>
        <p class="text-muted text-center mb-4">
          Register as a customer to start using our service.
        </p>

        <form @submit.prevent="register">
          <div class="mb-3">
            <label class="form-label">Full Name</label>
            <input v-model="form.name" @input="clearMessages" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Email</label>
            <input v-model="form.email" @input="clearMessages" type="email" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Phone</label>
            <input v-model="form.phone" @input="clearMessages" type="text" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <input v-model="form.password" @input="clearMessages" type="password" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Confirm Password</label>
            <input v-model="form.password_confirmation" @input="clearMessages" type="password" class="form-control" required />
          </div>

          <div class="d-grid">
            <button type="submit" class="btn btn-success" :disabled="loading">
              <span v-if="loading">⏳ Registering...</span>
              <span v-else>🚀 Register</span>
            </button>
          </div>

          <div class="d-flex justify-content-between mt-3">
            <a href="/login" class="text-decoration-none">Already Registered?</a>
          </div>
        </form>

        <div v-if="successMessage" class="alert alert-success mt-3">{{ successMessage }}</div>
        <div v-if="errorMessage" class="alert alert-danger mt-3">{{ errorMessage }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.logo-img {
  /* width: 80px; */
  height: auto;
  object-fit: contain;
}
</style>
