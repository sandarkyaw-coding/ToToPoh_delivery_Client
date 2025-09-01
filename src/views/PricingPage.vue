<template>
  <section id="pricing" class="py-5 bg-light">
    <div class="container">
      <div class="card p-4 shadow-sm">
        <h5 class="fw-bold">Pricing Calculator</h5>

        <!-- From State & City -->
        <div class="row g-2 mt-2">
          <div class="col-6">
            <select
              class="form-select"
              v-model="fromState"
              @change="getCities('from')"
            >
              <option value="">Select From State</option>
              <option v-for="state in states" :key="state.id" :value="state.id">
                {{ state.name }}
              </option>
            </select>
          </div>
          <div class="col-6">
            <select class="form-select" v-model="fromCity">
              <option value="">Select From City</option>
              <option v-for="city in fromCities" :key="city.id" :value="city.id">
                {{ city.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- To State & City -->
        <div class="row g-2 mt-2">
          <div class="col-6">
            <select
              class="form-select"
              v-model="toState"
              @change="getCities('to')"
            >
              <option value="">Select To State</option>
              <option v-for="state in states" :key="state.id" :value="state.id">
                {{ state.name }}
              </option>
            </select>
          </div>
          <div class="col-6">
            <select class="form-select" v-model="toCity">
              <option value="">Select To City</option>
              <option v-for="city in toCities" :key="city.id" :value="city.id">
                {{ city.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Weight -->
        <div class="row mt-2">
          <div class="col-12">
            <input
              type="number"
              min="1"
              class="form-control"
              placeholder="Weight (kg)"
              v-model.number="weight"
            />
          </div>
        </div>

        <!-- Button -->
        <div class="row mt-2">
          <div class="col-12">
            <button class="btn btn-dark w-100" @click="calculatePrice">
              Calculate
            </button>
          </div>
        </div>

        <!-- Result -->
        <div
          v-if="result"
          class="alert mt-3"
          :class="result.success ? 'alert-info' : 'alert-danger'"
        >
          <template v-if="result.success">
            <div><b>Total Price:</b> {{ result.total }} MMK</div>
            <div><b>Note:</b>
            <div class="">{{ result.description }}</div>
            </div>
          </template>
          <template v-else>
            <div><b>{{ result.message }}</b></div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import axios from "axios";

export default {
  name: "PricingCalculator",
  data() {
    return {
      states: [],
      fromState: "",
      toState: "",
      fromCities: [],
      toCities: [],
      fromCity: "",
      toCity: "",
      weight: 1,
      result: null,
      description: null,
    };
  },
  mounted() {
    this.getStates();
  },
  methods: {
    async getStates() {
      try {
        const res = await axios.get("http://localhost:8000/api/states");
        this.states = res.data;
      } catch (e) {
        console.error("Error loading states", e);
      }
    },
    async getCities(type) {
      const stateId = type === "from" ? this.fromState : this.toState;
      if (!stateId) return;

      try {
        const res = await axios.get(
          `http://localhost:8000/api/cities/${stateId}`
        );
        if (type === "from") {
          this.fromCities = res.data;
          this.fromCity = "";
        } else {
          this.toCities = res.data;
          this.toCity = "";
        }
      } catch (e) {
        console.error("Error loading cities", e);
      }
    },
    async calculatePrice() {
      if (!this.fromCity || !this.toCity || !this.weight) {
        this.result = {
          success: false,
          message: "Please select both cities and enter a valid weight.",
        };
        return;
      }

      try {
        const res = await axios.post(
          "http://localhost:8000/api/calculate-price",
          {
            from_city_id: this.fromCity,
            to_city_id: this.toCity,
            weight: this.weight,
          }
        );
        this.result = res.data;
      } catch (error) {
        this.result = {
          success: false,
          message:
            error.response?.data?.message || "Error calculating price",
          total: 0,
        };
      }
      console.log(this.result);
    },
  },
};
</script>
