import { ref, onMounted, watch } from "vue";

export function useCustomers() {
  const customers = ref<any[]>([]);

    onMounted(() => {
    const saved = localStorage.getItem("customers");
    if (saved) {
      customers.value = JSON.parse(saved);
    } else {
      customers.value = [
        { id: 1, name: "poupe", email: "poupe@example.com" },
        { id: 2, name: "gooddy", email: "gooddy@example.com" }
      ];
    }
  });

    watch(customers, (val) => {
    localStorage.setItem("customers", JSON.stringify(val));
  }, { deep: true });

  const addCustomer = async (payload: any) => {
    const newId = customers.value.length
      ? Math.max(...customers.value.map(c => c.id)) + 1
      : 1;
    customers.value.push({ id: newId, ...payload });
  };

  const updateCustomer = async (id: number, payload: any) => {
    const index = customers.value.findIndex(c => c.id === id);
    if (index !== -1) {
      customers.value[index] = { id, ...payload };
      localStorage.setItem("customers", JSON.stringify(customers.value));
    }
  };

  const deleteCustomer = async (id: number) => {
    customers.value = customers.value.filter(c => c.id !== id);
    localStorage.setItem("customers", JSON.stringify(customers.value));
  };

  return { customers, addCustomer, updateCustomer, deleteCustomer };
}
