<!-- src/layouts/RiderLayout.vue -->
<template>
  <div class="rider-layout d-flex">
    <!-- Sidebar -->
    <div
      class="sidebar bg-dark text-light p-3"
      :class="{ 'sidebar-collapsed': !sidebarOpen && isMobile }"
    >
      <h4 class="fw-bold mb-4 text-warning d-flex align-items-center">
        🏍 Rider
      </h4>

      <ul class="nav flex-column gap-2">
        <li class="nav-item">
          <router-link
            class="nav-link d-flex align-items-center"
            to="/rider-portal/dashboard"
            active-class="active"
          >
            <i class="bi bi-speedometer2 me-2"></i>
            Dashboard
          </router-link>
        </li>

        <!-- More links if needed -->
        <li class="nav-item mt-3">
          <button
            class="nav-link d-flex align-items-center text-danger fw-bold w-100 text-start"
            @click="logout"
          >
            <i class="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>
        </li>
      </ul>
    </div>

    <!-- Main content -->
    <div class="main flex-grow-1">
      <!-- Top Navbar (mobile only) -->
      <nav
        class="navbar navbar-dark d-md-none px-3"
        style="background:#000080;"
      >
        <span class="navbar-brand fw-bold">🏍 Rider Portal</span>
        <button
          class="btn btn-outline-light"
          @click="toggleSidebar"
        >
          ☰
        </button>
      </nav>

      <div class="content p-4">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()
const sidebarOpen = ref(true)
const isMobile = ref(false)

const checkScreen = () => {
  isMobile.value = window.innerWidth < 768
  sidebarOpen.value = !isMobile.value
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

onMounted(() => {
  checkScreen()
  window.addEventListener("resize", checkScreen)
})

onBeforeUnmount(() => {
  window.removeEventListener("resize", checkScreen)
})

const logout = () => {
  localStorage.removeItem("authToken")
  router.push("/")
}
</script>

<style scoped>
.rider-layout {
  min-height: 100vh;
}

.sidebar {
  width: 220px;
  min-height: 100vh;
  transition: all 0.3s ease;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.2);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1050;
}

.sidebar-collapsed {
  transform: translateX(-100%);
}

.main {
  margin-left: 220px;
  width: 100%;
  transition: margin-left 0.3s ease;
}

@media (max-width: 768px) {
  .main {
    margin-left: 0;
  }
}

.nav-link {
  border-radius: 8px;
  padding: 10px 14px;
  font-weight: 500;
  transition: 0.2s;
  color: #cfcfcf;
}

.nav-link:hover {
  background: #005f9e;
  color: #ffffff !important;
}

.nav-link.active {
  background: #ffd700 !important;
  color: #000 !important;
  font-weight: 600;
}
</style>
