<script setup>
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"
import axios from "axios"
import dayjs from "dayjs"

const router = useRouter()
const orders = ref([])
const loading = ref(false)
const currentPage = ref(1)
const lastPage = ref(1)

const fetchOrders = async (page = 1) => {
  loading.value = true
  try {
    const res = await axios.get(`http://localhost:8000/api/tracking/orderListByUser?page=${page}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
    })
    const paginated = res.data.data
    orders.value = (Array.isArray(paginated?.data) ? paginated.data : []).map(order => ({
      id: order.id,
      code: order.tracking_code,
      status: order.status,
      date: dayjs(order.created_at).format("YYYY-MM-DD")
    }))
    currentPage.value = paginated.current_page
    lastPage.value = paginated.last_page
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchOrders())

const viewOrder = (order) => {
  router.push(`/customer-portal/orders/${order.id}`)
}

const statusClass = (status) => {
  switch(status.toLowerCase()) {
    case 'delivered': return 'badge-delivered'
    case 'in_transit': return 'badge-transit'
    default: return 'badge-pending'
  }
}
</script>

<template>
  <div class="orders-page container-fluid">
    <div class="header mb-4 text-center text-md-start">
      <h3 class="fw-bold text-primary">📦 My Orders</h3>
      <p class="text-muted mb-4">Track and manage all your orders.</p>
    </div>

    <div class="card orders-card shadow-sm mx-auto">
      <div class="card-header bg-warning text-white fw-bold">📋 Orders</div>
      <div class="card-body p-3">
        <table class="table align-middle table-hover mb-0">
          <thead class="table-light">
            <tr>
              <th>Order Code</th>
              <th>Status</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody v-if="loading">
            <tr>
              <td colspan="4" class="text-center text-muted">⏳ Loading...</td>
            </tr>
          </tbody>
          <tbody v-else>
            <tr v-for="order in orders" :key="order.id">
              <td>{{ order.code }}</td>
              <td><span :class="statusClass(order.status)">{{ order.status }}</span></td>
              <td class="text-muted">{{ order.date }}</td>
              <td><button class="btn btn-sm btn-primary" @click.stop="viewOrder(order)">Details</button></td>
            </tr>
            <tr v-if="orders.length === 0">
              <td colspan="4" class="text-center text-muted">🚫 No orders found</td>
            </tr>
          </tbody>
        </table>

        <div class="d-flex justify-content-between align-items-center mt-3">
          <button class="btn btn-outline-primary btn-sm" :disabled="currentPage === 1 || loading" @click="fetchOrders(currentPage - 1)">
            ⬅ Previous
          </button>
          <span class="text-muted">Page {{ currentPage }} of {{ lastPage }}</span>
          <button class="btn btn-outline-primary btn-sm" :disabled="currentPage === lastPage || loading" @click="fetchOrders(currentPage + 1)">
            Next ➡
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orders-page {
  background: #f8f9fa;
  padding: 2rem;
  min-height: 100vh;
  max-width: 1400px;
  margin: 0 auto;
}
.orders-card {
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
}
.table-hover tbody tr:hover {
  background: #00CED1;
  color: #fff;
}
.badge-delivered { background: #32CD32; color: #fff; padding: 0.25em 0.5em; border-radius: 4px; }
.badge-transit { background: #FFD700; color: #000; padding: 0.25em 0.5em; border-radius: 4px; }
.badge-pending { background: #FF4500; color: #fff; padding: 0.25em 0.5em; border-radius: 4px; }

@media (max-width: 992px) {
  .orders-page { padding: 1.5rem; }
}
@media (max-width: 576px) {
  .orders-page { padding: 1rem; }
  table { font-size: 0.9rem; }
}
</style>
