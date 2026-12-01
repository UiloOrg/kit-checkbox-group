<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
import { ref } from 'vue';

import { UCheckboxGroup } from '@uilo/kit-checkbox-group';

const all = ref<(string | number)[]>(['design']);
const limited = ref<(string | number)[]>(['one']);
const custom = ref<(string | number)[]>(['custom-a']);
const lastChange = ref('');

const onChange = (value: (string | number)[]): void => {
  lastChange.value = value.length ? value.join('、') : '无';
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">全选与半选</h3>
      <UCheckboxGroup
        v-model="all"
        select-all
        select-all-label="全选技能"
        :options="[
          { label: '设计', value: 'design' },
          { label: '前端', value: 'frontend' },
          { label: '后端', value: 'backend' },
          { label: '测试', value: 'qa', disabled: true },
        ]"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">最少与最多选择</h3>
      <UCheckboxGroup
        v-model="limited"
        :min="1"
        :max="2"
        :options="[
          { label: '选项一', value: 'one' },
          { label: '选项二', value: 'two' },
          { label: '选项三', value: 'three' },
        ]"
      />
      <p class="hint">已选 {{ limited.length }} 项，限制 1 至 2 项</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义插槽与事件</h3>
      <UCheckboxGroup v-model="custom" :aria-label="'自定义选项'" @change="onChange">
        <template #default="{ isChecked, toggle, isDisabled }">
          <UCheckbox
            :model-value="isChecked('custom-a')"
            :disabled="isDisabled('custom-a')"
            label="自定义 A"
            @update:model-value="toggle('custom-a')"
          />
          <UCheckbox
            :model-value="isChecked('custom-b')"
            :disabled="isDisabled('custom-b')"
            label="自定义 B"
            @update:model-value="toggle('custom-b')"
          />
        </template>
      </UCheckboxGroup>
      <p class="hint">最近变化：{{ lastChange || '无' }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">禁用整组</h3>
      <UCheckboxGroup
        disabled
        :model-value="['read']"
        :options="[
          { label: '读取', value: 'read' },
          { label: '写入', value: 'write' },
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
