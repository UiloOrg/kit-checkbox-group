<script setup lang="ts">
import { ref } from 'vue';

import { UCheckboxGroup } from '@uilo/kit-checkbox-group';

const selected = ref<(string | number)[]>(['read']);

const options = [
  { label: '读取', value: 'read' },
  { label: '写入', value: 'write' },
  { label: '删除', value: 'delete' },
  { label: '管理成员', value: 'manage' },
];
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">受控与横向排列</h3>
      <UCheckboxGroup
        v-model="selected"
        :options="options"
        name="permission"
        aria-label="权限范围"
      />
      <p class="hint">已选择：{{ selected.join('、') || '无' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">非受控、纵向与小尺寸</h3>
      <UCheckboxGroup
        :default-value="['email']"
        direction="vertical"
        size="sm"
        :options="[
          { label: '邮件通知', value: 'email' },
          { label: '站内通知', value: 'inbox' },
          { label: '桌面通知', value: 'desktop', disabled: true },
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
