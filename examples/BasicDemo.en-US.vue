<script setup lang="ts">
import { ref } from 'vue';

import { UCheckboxGroup } from '@uilo/kit-checkbox-group';

const selected = ref<(string | number)[]>(['read']);

const options = [
  { label: 'Read', value: 'read' },
  { label: 'Write', value: 'write' },
  { label: 'Delete', value: 'delete' },
  { label: 'Manage members', value: 'manage' },
];
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled and horizontal</h3>
      <UCheckboxGroup
        v-model="selected"
        :options="options"
        name="permission"
        aria-label="Permission scope"
      />
      <p class="hint">Selected: {{ selected.join(', ') || 'none' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled, vertical, and small</h3>
      <UCheckboxGroup
        :default-value="['email']"
        direction="vertical"
        size="sm"
        :options="[
          { label: 'Email notifications', value: 'email' },
          { label: 'In-app notifications', value: 'inbox' },
          { label: 'Desktop notifications', value: 'desktop', disabled: true },
        ]"
      />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
