<script setup lang="ts">
import { ref } from "vue";
import { useCustomers } from "~/composables/useCustomers";

const { addCustomer } = useCustomers();
const name = ref("");
const email = ref("");

const save = async () => {
  if (!email.value.includes("@")) {
    alert("Invalid email");
    return;
  }
  await addCustomer({ name: name.value, email: email.value });
  name.value = "";
  email.value = "";
};
</script>

<template>
  <div>
    <h2>Add Customer</h2>
    <input v-model="name" placeholder="Name" />
    <input v-model="email" placeholder="Email" />
    <button @click="save">Add</button>
  </div>
</template>
