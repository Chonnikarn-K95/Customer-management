<script setup lang="ts">
import { ref } from "vue";
import { useRoute, navigateTo } from "#app";
import { useCustomers } from "~/composables/useCustomers";

const route = useRoute();
const id = Number(route.params.id);
const { customers, updateCustomer } = useCustomers();

const customer = ref(customers.value.find(c => c.id === id) || { name: "", email: "" });

const save = async () => {
  if (!customer.value.email.includes("@")) {
    alert("Invalid email");
    return;
  }
  await updateCustomer(id, customer.value);
  navigateTo("/customers");
};
</script>

<template>
  <div>
    <h1>Edit Customer</h1>
    <input v-model="customer.name" placeholder="Name" />
    <input v-model="customer.email" placeholder="Email" />
    <button @click="save">Save</button>
  </div>
</template>
