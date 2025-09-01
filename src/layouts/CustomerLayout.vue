<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()
const sidebarOpen = ref(false)

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const logout = () => {
  localStorage.removeItem("authToken")
  router.push("/")
}
</script>

<template>
  <div class="d-flex" style="min-height: 100vh; background: #f8f9fa;">
    <!-- Sidebar -->
    <nav
      class="sidebar bg-dark text-white p-3"
      :class="{ 'd-none': !sidebarOpen && isMobile }"
    >
      <h5 class="fw-bold mb-4 text-warning">🚀 Customer Portal</h5>
      <ul class="nav flex-column gap-2">
        <li class="nav-item">
          <router-link
            to="/customer-portal/dashboard"
            class="nav-link text-info"
            active-class="active"
          >
            🏠 Dashboard
          </router-link>
        </li>
        <li class="nav-item">
          <router-link
            to="/customer-portal/orders"
            class="nav-link text-info"
            active-class="active"
          >
            📦 My Orders
          </router-link>
        </li>
        <li class="nav-item">
          <router-link
            to="/customer-portal/profile"
            class="nav-link text-info"
            active-class="active"
          >
            👤 Profile
          </router-link>
        </li>
        <li class="nav-item mt-3">
          <button
            class="btn btn-outline-danger w-100 fw-bold"
            @click="logout"
          >
            🚪 Logout
          </button>
        </li>
      </ul>
    </nav>

    <!-- Main content -->
    <div class="flex-grow-1">
      <!-- Top navbar (mobile only) -->
      <nav class="navbar navbar-light bg-white shadow-sm d-md-none">
        <div class="container-fluid">
          <span class="navbar-brand mb-0 h5 text-primary fw-bold">
            Customer Portal
          </span>
          <button
            class="btn btn-dark"
            @click="toggleSidebar"
          >
            ☰
          </button>
        </div>
      </nav>

      <!-- Main content -->
      <main>
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  width: 250px;
  min-height: 100vh;
  position: fixed;   /* stick to viewport */
  top: 0;
  left: 0;
  z-index: 1000;     /* stay above content */
}

.flex-grow-1 {
  margin-left: 250px; /* prevent content from hiding under sidebar */
}

.nav-link {
  border-radius: 6px;
  transition: 0.2s;
}

.nav-link:hover {
  background-color: #198754; /* Bootstrap green */
  color: #fff !important;
}

.nav-link.active {
  background-color: #ffc107 !important; /* Bootstrap yellow */
  color: #fff !important;
  font-weight: 600;
}
</style>
