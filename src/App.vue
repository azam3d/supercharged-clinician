
<template>
  <RouterView />
</template>

<!-- <template>
  <div>
    <Topbar @toggleSidebar="toggleSidebar" />
    <div class="d-flex">
      <Sidebar :visible="sidebarVisible" />
      <div id="content" :class="{ 'full-width': !sidebarVisible }" class="p-3 flex-grow-1">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import Topbar from './components/Topbar.vue'

const sidebarVisible = ref(true)
function toggleSidebar() {
  sidebarVisible.value = !sidebarVisible.value
}
</script>

<style>
#content.full-width {
  margin-left: 0 !important;
}
</style> -->
