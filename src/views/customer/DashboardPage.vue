<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"

const userName = ref("")
const totalOrders = ref(0)
const inTransit = ref(0)
const delivered = ref(0)

const fetchProfile = async () => {
  try {
    const res = await axios.get("http://localhost:8000/api/user/profile", {
      headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
    })
    userName.value = res.data.data.name
  } catch {
    userName.value = "Guest"
  }
}

const fetchStats = async () => {
  try {
    const res = await axios.get("http://localhost:8000/api/tracking/orderListByUser", {
      headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
    })
    const paginated = res.data.data
    const orders = Array.isArray(paginated?.data) ? paginated.data : []

    totalOrders.value = paginated.total
    inTransit.value = orders.filter(o => o.status === "in_transit").length
    delivered.value = orders.filter(o => o.status === "delivered").length
  } catch (err) {
    console.error(err)
  }
}

onMounted(() => {
  fetchProfile()
  fetchStats()
})
</script>

<template>
  <div class="dashboard-page container-fluid">
    <div class="header mb-5 text-center text-md-start">
      <h3 class="fw-bold text-primary">Welcome back, {{ userName }} 👋</h3>
      <p class="text-muted">Here’s a quick overview of your activity</p>
    </div>

    <div class="row g-4 justify-content-center">
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card stat-card h-100 shadow-sm">
          <div class="card-body text-center">
            <h6 class="text-secondary fw-semibold">Total Orders</h6>
            <h2 class="text-primary fw-bold">{{ totalOrders }}</h2>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6 col-lg-4">
        <div class="card stat-card h-100 shadow-sm">
          <div class="card-body text-center">
            <h6 class="text-secondary fw-semibold">In Transit</h6>
            <h2 class="fw-bold text-warning">{{ inTransit }}</h2>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6 col-lg-4">
        <div class="card stat-card h-100 shadow-sm">
          <div class="card-body text-center">
            <h6 class="text-secondary fw-semibold">Delivered</h6>
            <h2 class="text-success fw-bold">{{ delivered }}</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-page {
  padding: 2rem;
  min-height: 100vh;
  background: #f8f9fa;
  max-width: 1400px; /* center content */
  margin: 0 auto;
}
.stat-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 2rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.12);
}

@media (max-width: 992px) {
  .dashboard-page { padding: 1.5rem; }
}
@media (max-width: 576px) {
  .dashboard-page { padding: 1rem; }
}
</style>
