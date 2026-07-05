<script setup lang="ts">
import { useCustomers } from "~/composables/useCustomers";
import CustomerForm from "~/components/CustomerForm.vue";

const { customers, deleteCustomer } = useCustomers();
</script>

<template>
  <div>
    <h1>Customer List</h1>
    <ul>
      <li v-for="c in customers" :key="c.id">
        {{ c.name }} - {{ c.email }}
        <NuxtLink :to="`/customers/${c.id}`">Edit</NuxtLink>
        <button @click="deleteCustomer(c.id)">Delete</button>
      </li>
    </ul>
    <CustomerForm />
  </div>
</template>
