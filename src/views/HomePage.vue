<template>
  <!-- Hero Section -->
  <section class="hero d-flex align-items-center text-center">
    <div class="container">
      <h1 class="display-4 fw-bold">Fast & Reliable Delivery</h1>
      <p class="lead">Your trusted partner in express logistics</p>
      <a href="#" class="btn btn-warning btn-lg">Get Started</a>
    </div>
  </section>

  <!-- Tracking / Pricing -->
  <section id="tracking" class="py-5 bg-light">
    <div class="container">
      <div class="row g-4">
        <div class="col-md-6">
          <div class="card p-4 shadow-sm">
            <h5 class="fw-bold">Track Your Parcel</h5>
            <div class="input-group mt-3">
              <input type="text" class="form-control" placeholder="Enter Tracking Code" />
              <button class="btn btn-warning text-white">Track</button>
            </div>
          </div>
        </div>
        <div class="col-md-6" id="pricing">
          <div class="card p-4 shadow-sm">
            <h5 class="fw-bold">Pricing</h5>
            <form class="row g-2 mt-2">
              <div class="col-6">
                <input class="form-control" placeholder="From City" />
              </div>
              <div class="col-6">
                <input class="form-control" placeholder="To City" />
              </div>
              <div class="col-12">
                <input class="form-control" placeholder="Weight (kg)" />
              </div>
              <div class="col-12">
                <button type="button" class="btn btn-dark w-100">Calculate</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Services -->
  <section class="py-5">
    <div class="container text-center">
      <h2 class="fw-bold mb-4">Our Services</h2>
      <div class="row g-4">
        <div class="col-md-4">
          <div class="service-card">
            <h5>Parcel Delivery</h5>
            <p>Fast, secure and trackable delivery for your packages.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="service-card">
            <h5>Express Shipping</h5>
            <p>Get your items delivered within 24 hours in major cities.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="service-card">
            <h5>International</h5>
            <p>Send and receive parcels across the globe with ease.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.hero {
  background: linear-gradient(135deg, #fff7e6, #fff);
  min-height: 70vh;
}
.service-card {
  border: 1px solid #eee;
  border-radius: 1rem;
  padding: 1.5rem;
  background: #fff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}
</style>

<script src="../js/homePage.js">
</script>
