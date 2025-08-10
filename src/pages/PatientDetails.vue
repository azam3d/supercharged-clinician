<template>
  <div>
    <h1>Profile</h1>
    <div v-if="loading">Loading...</div>
    <div v-else>
      <p><strong>Name:</strong> {{ user?.username }}</p>
      <p><strong>Email:</strong> {{ user?.email }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'

interface User {
  id: number;
  user_public_id: string;
  username: string;
  email: string;
  facebook_id: string;
  verified: boolean;
  credentials: string;
  profile_photo: string;
  phone: string;
}

const user = ref<User | null>(null)
const loading = ref(true)

onMounted(async () => {
  const res = await fetch('http://localhost:5000/api/user/list')
  const users: User[] = await res.json()
  user.value = users[0]
  console.log(users[0])
  loading.value = false
})
</script>
