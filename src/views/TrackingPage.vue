<template>
  <section class="p-4">
    <div class="container">
      <h2 class="text-center mb-4">Track Your Package</h2>

      <!-- Search Form -->
      <form @submit.prevent="searchCode" class="d-flex mb-4 justify-content-center">
        <input
          v-model="trackingCode"
          type="text"
          class="form-control w-50"
          placeholder="Enter Tracking Code"
        />
        <button type="submit" class="btn btn-primary ms-2">Search</button>
      </form>

      <!-- Loading / Error -->
      <div v-if="loading" class="text-center text-secondary mb-4">Searching...</div>
      <div v-if="error" class="text-center text-danger mb-4">{{ error }}</div>

      <!-- Order Details -->
      <div v-if="order">
        <div class="card mb-4">
          <div class="card-body text-center">
            <h5 class="card-title">Tracking Code: {{ order.tracking_code }}</h5>
          </div>
        </div>

        <!-- Combined Timeline for all deliveries -->
        <div class="card p-4">
          <ul class="timeline list-unstyled position-relative mb-0">
            <li
              v-for="track in allTrackings"
              :key="track.id"
              class="mb-4 position-relative ps-4"
            >
              <!-- Dot -->
              <span
                class="position-absolute top-0 start-0 rounded-circle"
                :class="['dot', trackStatusColor(track.status)]"
              ></span>
              <!-- Content -->
              <div class="ml-2">
                <strong>{{ track.status }}</strong> — {{ track.location }}
                <div class="text-muted small">{{ new Date(track.created_at).toLocaleString() }}</div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div v-if="!order && !loading && trackingCode" class="text-center text-secondary mt-4">
        No tracking info found.
      </div>
    </div>
  </section>
</template>

<script>
import axios from "axios";

export default {
  name: "TrackByCode",
  data() {
    return {
      trackingCode: "",
      order: null,
      loading: false,
      error: null,
    };
  },
  computed: {
    allTrackings() {
      // Combine all trackings from all deliveries, sorted by created_at
      if (!this.order) return [];
      return this.order.deliveries
        .flatMap(d => d.trackings)
        .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    }
  },
  methods: {
    async searchCode() {
      this.loading = true;
      this.error = null;
      this.order = null;

      try {
        const res = await axios.post(
          "http://127.0.0.1:8000/api/tracking/by-code",
          { tracking_code: this.trackingCode }
        );

        if (res.data.success) {
          this.order = res.data.order;
          console.log("Order:", this.order);
        }
      } catch (err) {
        this.error = err.response?.data?.message || "Something went wrong";
        console.error(err);
      } finally {
        this.loading = false;
      }
    },
    trackStatusColor(status) {
      // Bootstrap color classes for dots
      switch (status) {
        case "picked_up": return "bg-warning";
        case "origin_at": return "bg-secondary";
        case "in_transit": return "bg-info";
        case "arrived_at": return "bg-primary";
        case "out_for_delivery": return "bg-orange"; // optional custom
        case "delivered": return "bg-success";
        case "failed": return "bg-danger";
        default: return "bg-dark";
      }
    },
  },
};
</script>

<style scoped>
/* Timeline vertical line */
.timeline::before {
  content: '';
  position: absolute;
  left: 12px;
  top: 0;
  bottom: 0;
  width: 4px;
  background: #dee2e6;
}

/* Dot for each tracking */
.dot {
  width: 16px;
  height: 16px;
  top: 0;
  left: 0;
}
</style>
