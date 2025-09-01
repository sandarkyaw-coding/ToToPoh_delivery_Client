<template>
  <div class="d-flex align-items-center justify-content-center min-vh-100 bg-light">
    <div class="card shadow-lg rounded-4" style="width: 400px;">
      <div class="card-body">
         <div class="logo text-center">
      <img src="../assets/logo-removebg.png" alt="App Logo" class="logo-img" />
    </div>
        <h3 class="text-center mb-4">To To Poh Delivery</h3>

        <form @submit.prevent="handleLogin">
          <!-- Email -->
          <div class="mb-3">
            <label for="email" class="form-label">Email address</label>
            <input
              v-model="userData.email"
              type="email"
              class="form-control"
              id="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <!-- Password -->
          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input
              v-model="userData.password"
              type="password"
              class="form-control"
              id="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <!-- Login Button -->
          <div class="d-grid">
            <button type="submit" class="btn btn-primary">
              Login
            </button>
          </div>

          <!-- Links -->
          <div class="d-flex justify-content-between mt-3">
            <!-- <a href="#" class="text-decoration-none">Forgot password?</a> -->
            <a href="/register" class="text-decoration-none">
              Create account?
            </a>

          </div>
        </form>
      </div>
    </div>
  </div>
</template>
<!-- 
<script>
import axios from 'axios';
export default {
  name: "LoginPage",
  data() {
     return {
      userData: {
        email: "",
      password: "",
      }
    };
  },
   methods: {
    handleLogin() {
      console.log(this.userData);
      
      axios.post("http://localhost:8000/api/user/login", this.userData).then
      ((response)=>{
        console.log(response.data);
        
        if(response.data.token == null){
          console.log("there is no user")
        }else{
          // Save token or user info (depends on your API response)
      localStorage.setItem("authToken", response.data.token);
      localStorage.setItem("user", response.data.user);
      localStorage.setItem("role", response.data.user.role);
        }
}).catch
      ((error)=>{
        console.log(error);
      })
      // user check
      // if (this.email && this.password) {
      //   // ✅ Save login status (example using localStorage)
      //   localStorage.setItem("auth", "true")

        // Redirect back to original route if exists
      //   const redirectPath = this.$route.query.redirect || "/customer-portal/dashboard"
      //   this.$router.push(redirectPath)
      // } else {
      //   alert("Please enter your email and password.")
      // }
    },
},
};
</script> -->

<script>
import axios from 'axios';
export default {
  name: "LoginPage",
  data() {
    return {
      userData: {
        email: "",
        password: "",
      }
    };
  },
  methods: {
    async handleLogin() {
      try {
        const response = await axios.post("http://localhost:8000/api/user/login", this.userData);

        if (!response.data.token) {
          alert("Invalid credentials");
          return;
        }

        // Save token & user info
        localStorage.setItem("authToken", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user)); // must stringify
        localStorage.setItem("role", response.data.user.role);

        // Redirect by role
        if (response.data.user.role === "customer") {
          this.$router.push("/customer-portal/dashboard");
        } else if (response.data.user.role === "rider") {
          this.$router.push("/rider-portal/dashboard");
        } else {
          this.$router.push("/"); // fallback
        }

      } catch (error) {
        console.error(error);
        alert("Login failed. Please try again.");
      }
    }
  }
};
</script>


<style scoped>
/* Optional custom UI tweaks */
.card {
  border: none;
}
</style>
