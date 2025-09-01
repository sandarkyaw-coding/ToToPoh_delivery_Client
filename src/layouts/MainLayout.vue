<template>
    <div>
        <!-- Navbar -->
        <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
            <div class="container">
                <a class="navbar-brand fw-bold text-warning" href="#">ToToPoh Delivery</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item"><router-link class="nav-link" to="/">Home</router-link></li>
                        <li class="nav-item"><router-link class="nav-link" to="/terms&conditions">Terms&Conditions</router-link></li>
                        <li class="nav-item"><router-link class="nav-link" to="/tracking">Tracking</router-link></li>
                        <li class="nav-item"><router-link class="nav-link" to="/pricing">Pricing</router-link></li>
                        <li class="nav-item">
                            <router-link class="nav-link" to="/login"  target="_blank">Customer Portal</router-link>
                        </li>
                        <li class="nav-item"><router-link class="nav-link" to="/contact">Contact</router-link></li>
                    </ul>
                </div>
            </div>
        </nav>

        <!-- Page Content -->
        <main class="container" style="padding-top: 70px; padding-bottom: 60px;">
            <router-view />
        </main>

        <!-- Footer -->
        <footer class="bg-dark text-white text-center fixed-bottom d-flex align-items-center justify-content-center">
            <p class="mb-0">&copy; 2025 ToToPoh Delivery. All Rights Reserved.</p>
        </footer>
    </div>
</template>

<script>
export default {
    name: "MainLayout",
};
</script>
