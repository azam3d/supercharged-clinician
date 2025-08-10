<template>
  <div class="dashboard">
    <nav id="topbar" class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <button id="toggleSidebar" class="btn btn-dark d-lg-none" @click="toggleSidebar" aria-label="Toggle sidebar">☰</button>

        <a class="navbar-brand ms-3" href="#">
          <h2>Super Clinician</h2>
          <!-- <img style="height: 25px;" data-src="holder.js/92x40/auto" src="@/assets/images/tripfinder-logo.png" alt="TripFinder Logo"> -->
        </a>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a class="nav-link" href="#"><font-awesome-icon icon="fa-regular fa-bell" /></a>
            </li>

            <li v-if="isLoggedIn" class="nav-item text-nowrap">
              <a class="nav-link clickable" @click="performLogout">Sign out</a>
            </li>

            <router-link v-else to="agent_signin" class="nav-link">
              Sign In
            </router-link>
          </ul>
        </div>
      </div>
    </nav>

    <div id="sidebar" class="d-flex flex-column bg-dark" :class="{ showsidebar }">
      <div class="sidebar-group main-nav-group">
        <h6 class="sidebar-group-title">Main Navigation</h6>

        <ul class="nav nav-pills flex-column mb-auto">
          <li class="nav-item mb-2">
            <router-link to="/patient-list" class="nav-link">
              <i class="me-2 fa-solid fa-hospital-user"></i>

              <font-awesome-icon icon="fa-solid fa-chart-line" />
              Patient List
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link to="/patient-details" class="nav-link text-white">
              <i class="me-2 fa-solid fa-hospital-user"></i>

              Patient Details <!-- <span class="badge bg-danger ms-2">10</span> -->
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link to="/settings" class="nav-link text-white">
              <i class="me-2 fa-solid fa-hospital-user"></i>

              Settings
            </router-link>
          </li>
        </ul>
      </div>

      <div class="sidebar-group admin-group">
        <h6 class="sidebar-group-title">Administration</h6>
        <ul class="nav nav-pills flex-column mb-auto">
          <li class="nav-item mb-2">
            <router-link to="/bookings" class="nav-link text-white">
              <i class="me-2 fa-solid fa-hospital-user"></i>

              Bookings
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link to="/notifications" class="nav-link text-white">
              <i class="me-2 fa-solid fa-hospital-user"></i>

              Notifications<span class="badge bg-danger ms-2">5</span>
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link to="/profile" class="nav-link text-white">
              <i class="me-2 fa-solid fa-hospital-user"></i>

              Profile
            </router-link>
          </li>
        </ul>
      </div>

      <hr>
      <!-- <p class="text-center fw-bold mb-0">Welcome, {{ current_user.user_username }}</p> -->
    </div>

    <div id="content">
      <main class="container p-0">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  padding-top: 56px;
}
#topbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1030;
}

#sidebar {
  position: fixed;
  top: 56px; /* Height of topbar */
  left: 0;
  height: calc(100% - 56px);
  width: 250px;
  color: white;
  padding-top: 1rem;
  transition: transform 0.3s ease;
  z-index: 1020;
}

#sidebar .router-link-exact-active {
  background-color: #0d6efd !important;
}

/* Sidebar hidden on smaller screens */
#sidebar.hide-sidebar {
  transform: translateX(-250px);
}

.sidebar-group {
  margin-bottom: 1rem;
}

.sidebar-group-title {
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 0.75rem 1rem 0.5rem 1rem;
  margin: 0;
  color: rgba(255, 255, 255, 0.7);
}

.main-nav-group {
  background-color: #212529;
  padding-top: 1rem;
}

.admin-group {
  background-color: #4a148c;
  padding-bottom: 1rem;
}

.admin-group .sidebar-group-title {
  color: rgba(255, 255, 255, 0.9);
}

/* Sidebar links */
#sidebar a {
  color: white;
  text-decoration: none;
  display: block;
  /* align-items: center; */
  padding: 0.75rem 1rem;
}

#sidebar a svg {
  margin-right: 10px;
  width: 20px;
  text-align: center;
}

#sidebar a:hover {
  background-color: #495057;
}

#content {
  background-color: #F0F3FF;
  margin-left: 250px;
  padding: 1rem;
  transition: margin-left 0.3s ease;
  width: auto;
  position: relative;
  min-height: calc(100vh - 56px);
}

#content .container {
  max-width: 100%;
  padding-right: 1rem;
  padding-left: 1rem;
  margin-right: auto;
  margin-left: auto;
}

/* Main content adjustment on small screens */
#content.fullwidth {
  margin-left: 0;
}

.clickable {
  cursor: pointer;
}

@media (max-width: 992px) {
  #sidebar {
    transform: translateX(-250px);
  }

  #content {
    margin-left: 0;
    width: 100%;
  }

  #sidebar.showsidebar {
    transform: translateX(0);
  }
}
</style>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const showsidebar = ref(false)
const fullwidth = ref(false)

const errorMessage = ref<string | null>(null)
const isLoggedIn = ref(false)
const router = useRouter()
// const base_url = import.meta.env.VITE_API_URL

const toggleSidebar = () => {
  showsidebar.value = !showsidebar.value
  fullwidth.value = !fullwidth.value
}

const performLogout = async () => {
  try {
    const response = await fetch(`${base_url}/logout`)
    const data = await response.json()

    if (!response.ok) {
      const error = (data && data.message) || response.status
      throw new Error(error)
    }
    localStorage.removeItem('authToken')
    isLoggedIn.value = false
    router.push('agent_signin')
  } catch (error: any) {
    errorMessage.value = error.message || 'An unknown error occurred'
    console.error('There was an error!', error)
  }
}

onMounted(async () => {
  // const token = localStorage.getItem('authToken')

  // if (!token) {
  //   router.push('signin')
  //   return
  // }
  // if (token !== null) {
  //   isLoggedIn.value = true
  //   console.log('token: ' + token)
  // }
})
</script>
