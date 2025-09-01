<!-- src/views/customer/Profile.vue -->
<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"

const user = ref({
  name: "",
  email: "",
  phone: ""
})
const loading = ref(false)
const successMessage = ref("")
const errorMessage = ref("")

const fetchProfile = async () => {
  loading.value = true
  try {
    const res = await axios.get("http://localhost:8000/api/user/profile", {
      headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
    })
    user.value = res.data.data
  } catch (err) {
    errorMessage.value = err.response?.data?.message || "Failed to load profile."
  } finally {
    loading.value = false
  }
}

const updateProfile = async () => {
  loading.value = true
  try {
    await axios.put("http://localhost:8000/api/user/profile", user.value, {
      headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
    })
    successMessage.value = "✅ Profile updated successfully!"
    errorMessage.value = ""
  } catch (err) {
    errorMessage.value = err.response?.data?.message || "Failed to update profile."
    successMessage.value = ""
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchProfile())
</script>

<template>
  <div class="profile-page container">
    <h3 class="fw-bold mb-3 text-primary">👤 My Profile</h3>
    <p class="text-muted mb-4">Manage your personal information below.</p>

    <div class="card shadow-sm border-0 rounded-3 profile-card">
      <div class="card-header bg-warning text-white fw-bold">📝 Profile Information</div>
      <div class="card-body">
        <form @submit.prevent="updateProfile">
          <div class="mb-3">
            <label class="form-label text-secondary">Full Name</label>
            <input v-model="user.name" type="text" class="form-control input-field" required />
          </div>

          <div class="mb-3">
            <label class="form-label text-secondary">Email</label>
            <input v-model="user.email" type="email" class="form-control input-field" required />
          </div>

          <div class="mb-3">
            <label class="form-label text-secondary">Phone</label>
            <input v-model="user.phone" type="text" class="form-control input-field" />
          </div>

          <button type="submit" class="btn btn-success w-100" :disabled="loading">
            {{ loading ? "⏳ Updating..." : "💾 Save Changes" }}
          </button>
        </form>

        <div v-if="successMessage" class="alert alert-success mt-3">{{ successMessage }}</div>
        <div v-if="errorMessage" class="alert alert-danger mt-3">{{ errorMessage }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-page {
  width: 100%;
  padding: 2rem;
  background: #F0F0F0; /* light grey like layout background */
  min-height: 100vh;
}

.profile-card {
  background: #FFFFFF; /* main card white */
  border-radius: 12px;
}

/* Input fields */
.input-field {
  border-radius: 6px;
  transition: 0.2s;
  border: 1px solid #00CED1; /* turquoise border */
}
.input-field:focus {
  box-shadow: 0 0 0 0.2rem rgba(0, 206, 209, 0.25); /* turquoise shadow */
}

/* Card header */
.card-header {
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
}

/* Responsive */
@media (max-width: 768px) {
  .profile-page {
    padding: 1rem;
  }
  .card-body {
    padding: 1rem;
  }
}
</style>
