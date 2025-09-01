import { createRouter, createWebHistory } from 'vue-router'

// import pages
import HomePage from '../views/HomePage.vue'
import AboutPage from '../views/AboutPage.vue'
import ContactPage from '../views/ContactPage.vue'
// import CustomerPage from '../views/CustomerPage.vue'
import PricingPage from '../views/PricingPage.vue'
import TermsConditionPage from '../views/TermsConditionPage.vue'
// import RegisterPage from '../views/RegisterPage.vue'
// import LoginPage from '../views/LoginPage.vue'
import TrackingPage from '../views/TrackingPage.vue'
import MainLayout from '../layouts/MainLayout.vue'
import CustomerLayout from '../layouts/CustomerLayout.vue'
import DashboardPage from '../views/customer/DashboardPage.vue'
import LoginPage from '../views/LoginPage.vue'
import RiderLayout from '../layouts/RiderLayout.vue'
import RiderDashboardPage from '../views/rider/RiderDashboardPage.vue'
import MyOrderPage from '../views/customer/MyOrderPage.vue'
import ProfilePage from '../views/customer/ProfilePage.vue'
import OrderDetail from '../views/customer/OrderDetail.vue'
import RegisterPage from '../views/RegisterPage.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,   // Wrap with layout
    children: [
      { path: '', name: 'home', component: HomePage },
      { path: 'about', name: 'about', component: AboutPage },
      { path: 'contact', name: 'contact', component: ContactPage },
      { path: 'pricing', name: 'pricing', component: PricingPage },
      { path: 'tracking', name: 'tracking', component: TrackingPage },
      { path: 'terms&conditions', name: 'terms&conditions', component: TermsConditionPage },
      
    ]
  },
  // customer portal layout + child
 {
    path: '/customer-portal',
    component: CustomerLayout,
    children: [
      {
        path: 'dashboard',
        name: 'customer-dashboard',
        component: DashboardPage
      },{
        path: 'orders',
        name: 'orders',
        component: MyOrderPage
      },{
        path: "orders/:id",
        name: "OrderDetail",
        component: OrderDetail,
        props: true
      },{
        path: 'profile',
        name: 'profile',
        component: ProfilePage
      },

    ]
  },
    // rider portal layout + child
 {
    path: '/rider-portal',
    component: RiderLayout,
    children: [
      {
        path: 'dashboard',
        name: 'rider-dashboard',
        component: RiderDashboardPage
      }
    ]
  },

  // Login outside layout
  {
    path: '/login',
    name: 'login',
    component: LoginPage
  },
  // register
   {
    path: '/register',
    name: 'register',
    component: RegisterPage
  },

  // Redirect base /customer-portal to login
  {
    path: '/customer-portal',
    redirect: '/login'
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation Guard
router.beforeEach((to, _from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem("authToken");
    const role = localStorage.getItem("role");

    if (!token) {
      return next("/login"); // not logged in
    }

    if (to.meta.role && to.meta.role !== role) {
      return next("/login"); // wrong role
    }
  }
  next();
});
export default router;
