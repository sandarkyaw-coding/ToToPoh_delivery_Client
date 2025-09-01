<script setup>
import { ref, onMounted } from "vue"
import { useRoute } from "vue-router"
import axios from "axios"
import dayjs from "dayjs"

const route = useRoute()
const order = ref(null)
const loading = ref(true)

const fetchOrderDetail = async () => {
  try {
    const res = await axios.get(`http://localhost:8000/api/tracking/trackingDetailByUser/${route.params.id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
    })
    order.value = res.data
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchOrderDetail())

const statusClass = (status) => {
  switch(status.toLowerCase()) {
    case 'delivered': return 'badge-delivered'
    case 'in_transit': return 'badge-transit'
    default: return 'badge-pending'
  }
}
const formatDate = (date) => dayjs(date).format("YYYY-MM-DD HH:mm")
</script>

<template>
  <div class="order-detail-page">
    <h3 class="fw-bold mb-3 text-primary">📦 Order Details</h3>
    <div v-if="loading" class="text-muted">⏳ Loading...</div>

    <div v-else-if="order" class="card orders-card p-4">
      <h5 class="fw-bold">Order Code : {{ order.tracking_code }}</h5>
      <p class="text-muted">Created at: {{ formatDate(order.created_at) }}</p>
      <p><span :class="statusClass(order.status)">{{ order.status.replace("_"," ").toUpperCase() }}</span></p>

      <h6 class="mt-3">🚚 Deliveries</h6>
      <ul>
        <li v-for="delivery in order.deliveries" :key="delivery.id">
          Status: {{ delivery.status }} <br />
          Note: {{ delivery.note ?? "N/A" }}
          <ul>
            <li v-for="tracking in delivery.trackings" :key="tracking.id">
              {{ tracking.status.replace("_"," ").toUpperCase() }} - {{ formatDate(tracking.created_at) }}
              <span v-if="tracking.location">({{ tracking.location }})</span>
              <span v-if="tracking.note">- Note: {{ tracking.note }}</span>
            </li>
          </ul>
        </li>
      </ul>
    </div>

    <div v-else class="text-muted">🚫 Order not found</div>
  </div>
</template>

<style scoped>
.order-detail-page {
  background: #F0F0F0;
  padding: 2rem;
  min-height: 100vh;
}
.orders-card {
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
}
.badge-delivered { background: #32CD32; color: #FFFFFF; }
.badge-transit { background: #FFD700; color: #000; }
.badge-pending { background: #FF4500; color: #FFF; }

@media (max-width: 768px) {
  .order-detail-page { padding: 1rem; }
}
</style>
