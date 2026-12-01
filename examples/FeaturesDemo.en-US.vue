<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
import { ref } from 'vue';

import { UCheckboxGroup } from '@uilo/kit-checkbox-group';

const all = ref<(string | number)[]>(['design']);
const limited = ref<(string | number)[]>(['one']);
const custom = ref<(string | number)[]>(['custom-a']);
const lastChange = ref('');

const onChange = (value: (string | number)[]): void => {
  lastChange.value = value.length ? value.join(', ') : 'none';
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Select all and indeterminate</h3>
      <UCheckboxGroup
        v-model="all"
        select-all
        select-all-label="Select all skills"
        :options="[
          { label: 'Design', value: 'design' },
          { label: 'Frontend', value: 'frontend' },
          { label: 'Backend', value: 'backend' },
          { label: 'QA', value: 'qa', disabled: true },
        ]"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Minimum and maximum</h3>
      <UCheckboxGroup
        v-model="limited"
        :min="1"
        :max="2"
        :options="[
          { label: 'Option one', value: 'one' },
          { label: 'Option two', value: 'two' },
          { label: 'Option three', value: 'three' },
        ]"
      />
      <p class="hint">{{ limited.length }} selected, limit 1 to 2</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom slot and events</h3>
      <UCheckboxGroup v-model="custom" aria-label="Custom options" @change="onChange">
        <template #default="{ isChecked, toggle, isDisabled }">
          <UCheckbox
            :model-value="isChecked('custom-a')"
            :disabled="isDisabled('custom-a')"
            label="Custom A"
            @update:model-value="toggle('custom-a')"
          />
          <UCheckbox
            :model-value="isChecked('custom-b')"
            :disabled="isDisabled('custom-b')"
            label="Custom B"
            @update:model-value="toggle('custom-b')"
          />
        </template>
      </UCheckboxGroup>
      <p class="hint">Last change: {{ lastChange || 'none' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Disable the group</h3>
      <UCheckboxGroup
        disabled
        :model-value="['read']"
        :options="[
          { label: 'Read', value: 'read' },
          { label: 'Write', value: 'write' },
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
