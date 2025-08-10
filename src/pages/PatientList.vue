<template>
  <div>
    <h1 class="mt-4">Patient List</h1>
    <p>Ward 3A</p>

    <table>
      <thead>
        <tr>
          <th>Room - Bed</th>
          <th>Patient Name</th>
          <th>Episode No/ MRN</th>
          <th>Admission Date</th>
          <th>Diet Type</th>
          <th>Allergy</th>
          <th>Last Update</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(patient, index) in patients" :key="index">
          <td>{{ patient.roomBed }}</td>
          <td>{{ patient.name }}</td>
          <td>{{ patient.episodeNo }}</td>
          <td>{{ patient.admissionDate }}</td>
          <td>{{ patient.dietType }}</td>
          <td>{{ patient.allergy }}</td>
          <td>{{ patient.lastUpdate }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 24px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  border-radius: 8px;
  overflow: hidden;
}

th, td {
  padding: 12px 16px;
  text-align: left;
}

th {
  background-color: #f5f7fa;
  color: #333;
  font-weight: 600;
  border-bottom: 2px solid #e0e6ed;
}

tbody tr {
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.2s;
}

tbody tr:hover {
  background-color: #f9fafb;
}

td {
  color: #444;
}

h1 {
  margin-bottom: 8px;
  font-size: 2rem;
  color: #2d3a4b;
}

p {
  margin-bottom: 16px;
  color: #5a6a85;
}
</style>

<script setup lang="ts">
import { ref } from 'vue'

const patients = ref([
  {
    roomBed: '101 - 1',
    name: 'John Doe',
    episodeNo: 'E12345 / MRN001',
    admissionDate: '2024-06-01',
    dietType: 'Regular',
    allergy: 'None',
    lastUpdate: '2024-06-10 09:00'
  },
  {
    roomBed: '101 - 2',
    name: 'Jane Smith',
    episodeNo: 'E12346 / MRN002',
    admissionDate: '2024-06-02',
    dietType: 'Diabetic',
    allergy: 'Penicillin',
    lastUpdate: '2024-06-10 09:10'
  },
  {
    roomBed: '102 - 1',
    name: 'Alice Johnson',
    episodeNo: 'E12347 / MRN003',
    admissionDate: '2024-06-03',
    dietType: 'Low Sodium',
    allergy: 'Peanuts',
    lastUpdate: '2024-06-10 09:20'
  },
  {
    roomBed: '102 - 2',
    name: 'Bob Lee',
    episodeNo: 'E12348 / MRN004',
    admissionDate: '2024-06-04',
    dietType: 'Vegetarian',
    allergy: 'None',
    lastUpdate: '2024-06-10 09:30'
  },
  {
    roomBed: '103 - 1',
    name: 'Carol King',
    episodeNo: 'E12349 / MRN005',
    admissionDate: '2024-06-05',
    dietType: 'Gluten Free',
    allergy: 'Gluten',
    lastUpdate: '2024-06-10 09:40'
  },
  {
    roomBed: '103 - 2',
    name: 'David Brown',
    episodeNo: 'E12350 / MRN006',
    admissionDate: '2024-06-06',
    dietType: 'Vegan',
    allergy: 'Soy',
    lastUpdate: '2024-06-10 09:50'
  },
  {
    roomBed: '104 - 1',
    name: 'Emily White',
    episodeNo: 'E12351 / MRN007',
    admissionDate: '2024-06-07',
    dietType: 'Regular',
    allergy: 'None',
    lastUpdate: '2024-06-10 10:00'
  },
  {
    roomBed: '104 - 2',
    name: 'Frank Green',
    episodeNo: 'E12352 / MRN008',
    admissionDate: '2024-06-08',
    dietType: 'Low Carb',
    allergy: 'Eggs',
    lastUpdate: '2024-06-10 10:10'
  },
  {
    roomBed: '105 - 1',
    name: 'Grace Hall',
    episodeNo: 'E12353 / MRN009',
    admissionDate: '2024-06-09',
    dietType: 'Regular',
    allergy: 'None',
    lastUpdate: '2024-06-10 10:20'
  },
  {
    roomBed: '105 - 2',
    name: 'Henry Young',
    episodeNo: 'E12354 / MRN010',
    admissionDate: '2024-06-10',
    dietType: 'Diabetic',
    allergy: 'Shellfish',
    lastUpdate: '2024-06-10 10:30'
  },
  {
    roomBed: '106 - 1',
    name: 'Ivy Scott',
    episodeNo: 'E12355 / MRN011',
    admissionDate: '2024-06-11',
    dietType: 'Low Sodium',
    allergy: 'None',
    lastUpdate: '2024-06-10 10:40'
  },
  {
    roomBed: '106 - 2',
    name: 'Jack Turner',
    episodeNo: 'E12356 / MRN012',
    admissionDate: '2024-06-12',
    dietType: 'Vegetarian',
    allergy: 'Milk',
    lastUpdate: '2024-06-10 10:50'
  },
  {
    roomBed: '107 - 1',
    name: 'Karen Adams',
    episodeNo: 'E12357 / MRN013',
    admissionDate: '2024-06-13',
    dietType: 'Gluten Free',
    allergy: 'Wheat',
    lastUpdate: '2024-06-10 11:00'
  },
  {
    roomBed: '107 - 2',
    name: 'Leo Baker',
    episodeNo: 'E12358 / MRN014',
    admissionDate: '2024-06-14',
    dietType: 'Vegan',
    allergy: 'Tree Nuts',
    lastUpdate: '2024-06-10 11:10'
  },
  {
    roomBed: '108 - 1',
    name: 'Mona Clark',
    episodeNo: 'E12359 / MRN015',
    admissionDate: '2024-06-15',
    dietType: 'Regular',
    allergy: 'None',
    lastUpdate: '2024-06-10 11:20'
  }
])
</script>