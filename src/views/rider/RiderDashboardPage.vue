<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import dayjs from "dayjs";

const routes = ref([]);
const loading = ref(false);
const currentPage = ref(1);
const lastPage = ref(1);

const fetchRoutes = async (page = 1) => {
  loading.value = true;
  try {
    const res = await axios.get(`http://localhost:8000/api/deliveryRoute/list?page=${page}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
    });
    routes.value = res.data.data;
    currentPage.value = res.data.pagination.current_page;
    lastPage.value = res.data.pagination.last_page;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const updateRouteStatus = async (route) => {
  try {
    const res = await axios.put(
      `http://localhost:8000/api/deliveryRoute/${route.id}/status`,
      { status: route.status },
      { headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` } }
    );
    route.status = res.data.data.status;
    alert("✅ " + res.data.message);
  } catch (err) {
    console.error(err);
    alert("❌ Failed to update route status");
  }
};

const updateDeliveryStatus = async (delivery) => {
  try {
    const res = await axios.put(
      `http://localhost:8000/api/delivery/${delivery.id}/status`,
      {
        status: delivery.status,
        note: delivery.note ?? "",
        location: delivery.location ?? ""
      },
      { headers: { Authorization: `Bearer ${localStorage.getItem("authToken")}` } }
    );
    delivery.status = res.data.data?.status ?? delivery.status;
    alert(`✅ Delivery #${delivery.id} status updated`);
  } catch (err) {
    console.error(err);
    alert("❌ Failed to update delivery status");
  }
};

onMounted(() => fetchRoutes());
</script>

<template>
  <div class="container py-4">
    <h2 class="mb-4">🏍 Rider Dashboard</h2>

    <div v-if="loading">Loading...</div>

    <div v-else-if="routes.length">
      <div v-for="route in routes" :key="route.id" class="card mb-4 shadow-sm">
        <div class="text-center">
          <strong>Delivery Date:</strong> {{ dayjs(route.delivery_date).format('YYYY-MM-DD HH:mm') }}
        </div>

        <div class="card-body">
          <div class="d-flex flex-nowrap align-items-center mb-2 overflow-auto">
            <div class="me-4">
              <strong>Route #:</strong>
              <p> {{ route.route_code }}</p>
            </div>
            <div class="me-4">
              <strong>Origin:</strong>
              <p> {{ route.origin_city?.name }}</p>
            </div>
            <div class="me-4">
              <strong>Destination:</strong>
              <p>{{ route.destination_city?.name }}</p>
            </div>
            <div class="me-4 d-flex align-items-center">
              <strong>Status:</strong>
              <select class="form-select form-select-sm ms-2" v-model="route.status" @change="updateRouteStatus(route)">
                <option value="assigned">Assigned</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>


          <!-- Deliveries Table -->
          <h6 class="mt-3">📦 Deliveries</h6>
          <table class="table table-striped table-hover">
            <thead class="table-dark">
              <tr>
                <th>ID</th>
                <th>Status</th>
                <th>Receiver</th>
                <th>Phone</th>
                <th>Created At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="delivery in route.deliveries" :key="delivery.id">
                <td>{{ delivery.id }}</td>
                <td>
                  <span class="badge" :class="{
                    'bg-secondary': delivery.status === 'assigned',
                    'bg-primary': delivery.status === 'out_for_delivery',
                    'bg-success': delivery.status === 'delivered',
                    'bg-danger': delivery.status === 'failed'
                  }">
                    {{ delivery.status }}
                  </span>
                </td>
                <td>{{ delivery.order.receiver_name }}</td>
                <td>{{ delivery.order.receiver_phone }}</td>
                <td>{{ dayjs(delivery.created_at).format('YYYY-MM-DD HH:mm') }}</td>
                <td>
                  <select class="form-select form-select-sm" v-model="delivery.status"
                    @change="updateDeliveryStatus(delivery)">
                    <option value="assigned">Assigned</option>
                    <option value="out_for_delivery">Out for Delivery</option>
                    <option value="delivered">Delivered</option>
                    <option value="failed">Failed</option>
                  </select>
                </td>
              </tr>
              <tr v-if="route.deliveries.length === 0">
                <td colspan="6" class="text-center text-muted">🚫 No deliveries for this route yet</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Pagination -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <button class="btn btn-outline-primary btn-sm" :disabled="currentPage === 1 || loading"
          @click="fetchRoutes(currentPage - 1)">
          ⬅ Previous
        </button>
        <span class="text-muted">Page {{ currentPage }} of {{ lastPage }}</span>
        <button class="btn btn-outline-primary btn-sm" :disabled="currentPage === lastPage || loading"
          @click="fetchRoutes(currentPage + 1)">
          Next ➡
        </button>
      </div>

    </div>

    <div v-else class="alert alert-warning">
      🚫 No active routes assigned.
    </div>
  </div>
</template>

<style scoped>
.card-title {
  font-size: 1.25rem;
}

.table-hover tbody tr:hover {
  background: #F0F0F0;
}
</style>
