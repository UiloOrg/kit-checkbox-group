<script setup lang="ts">
import { UCheckboxGroup } from '@uilo/kit-checkbox-group';
</script>

<template>
  <div class="gallery-demo">
    <UCheckboxGroup
      :model-value="['a', 'b']"
      direction="vertical"
      size="sm"
      :options="[
        { label: '设计', value: 'a' },
        { label: '前端', value: 'b' },
        { label: '后端', value: 'c' },
      ]"
    />
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}
</style>
