<template>
  <div id="sidebar" :class="{ 'd-none': !visible }" class="bg-dark text-white p-3" style="width:250px;">
    <router-link to="/dashboard" class="d-block text-white mb-3">
      <i class="fas fa-tachometer-alt me-2"></i> Dashboard
    </router-link>
    <router-link to="/profile" class="d-block text-white mb-3">
      <i class="fas fa-user me-2"></i> Profile
    </router-link>
    <router-link to="/settings" class="d-block text-white mb-3">
      <i class="fas fa-cog me-2"></i> Settings
    </router-link>
  </div>
</template>

<script lang="ts" setup>
defineProps<{ visible: boolean }>()
</script>
