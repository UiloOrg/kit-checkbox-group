<script lang="ts">
/** 复选框值。
 * @en Checkbox value. */
export type CheckboxValue = string | number;

/** 复选框选项。
 * @en Checkbox option. */
export interface CheckboxOption {
  /** 选项文案。
   * @en Option label. */
  label: string;
  /** 选项值。
   * @en Option value. */
  value: CheckboxValue;
  /** 是否禁用该选项。
   * @en Whether this option is disabled. */
  disabled?: boolean;
}

/** 复选框组尺寸。
 * @en Checkbox group size. */
export type CheckboxGroupSize = 'sm' | 'md' | 'lg';

/** 排列方向。
 * @en Layout direction. */
export type CheckboxGroupDirection = 'horizontal' | 'vertical';

/** 复选框组属性。
 * @en Checkbox group props. */
export interface Props {
  /** 选中值集合；传入时受控。
   * @en Selected values; controlled when provided. */
  modelValue?: CheckboxValue[];
  /**
   * 非受控时的初始选中值。
   * @default []
   * @en Initially selected values when uncontrolled.
   */
  defaultValue?: CheckboxValue[];
  /**
   * 选项列表；为空时使用默认插槽自定义。
   * @default []
   * @en Option list; when empty, the default slot renders custom checkboxes.
   */
  options?: CheckboxOption[];
  /**
   * 禁用整个组。
   * @default false
   * @en Disable the whole group.
   */
  disabled?: boolean;
  /**
   * 排列方向。
   * @default 'horizontal'
   * @en Layout direction.
   */
  direction?: CheckboxGroupDirection;
  /**
   * 最少选中数量。
   * @default 0
   * @en Minimum selected count.
   */
  min?: number;
  /**
   * 最多选中数量。
   * @default Infinity
   * @en Maximum selected count.
   */
  max?: number;
  /** 原生 name。
   * @en Native name. */
  name?: string;
  /** 组的无障碍名称。
   * @en Accessible name for the group. */
  ariaLabel?: string;
  /**
   * 是否显示全选复选框；仅在 options 模式下生效。
   * @default false
   * @en Whether to show a select-all checkbox; only applies in options mode.
   */
  selectAll?: boolean;
  /** 全选复选框文案；为空时不渲染全选。
   * @en Label for the select-all checkbox; empty hides it. */
  selectAllLabel?: string;
  /**
   * 尺寸。
   * @default 'md'
   * @en Size.
   */
  size?: CheckboxGroupSize;
}

/** 复选框组事件。
 * @en Checkbox group events. */
export interface Emits {
  /** 选中集合变化。
   * @en Emitted when the selected set changes. */
  'update:modelValue': [value: CheckboxValue[]];
  /** 用户操作后的选中集合。
   * @en Emitted with the selected set after user interaction. */
  change: [value: CheckboxValue[]];
}

/** 复选框组插槽参数。
 * @en Checkbox group slot props. */
export interface CheckboxGroupSlotProps {
  /** 判断某个值是否选中。
   * @en Whether a value is selected. */
  isChecked: (value: CheckboxValue) => boolean;
  /** 切换某个值。
   * @en Toggle a value. */
  toggle: (value: CheckboxValue) => void;
  /** 判断某个值是否禁用。
   * @en Whether a value is disabled. */
  isDisabled: (value: CheckboxValue) => boolean;
}

/** 复选框组插槽。
 * @en Checkbox group slots. */
export interface Slots {
  /** 自定义复选框列表。
   * @en Custom checkbox list. */
  default: (props: CheckboxGroupSlotProps) => unknown;
}
</script>

<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { computed, ref } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  defaultValue: () => [],
  options: () => [],
  disabled: false,
  direction: 'horizontal',
  min: 0,
  max: Number.POSITIVE_INFINITY,
  name: '',
  ariaLabel: '',
  selectAll: false,
  selectAllLabel: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UCheckboxGroup', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'] as const, 'UCheckboxGroup');
defineSlots<Slots>();

const inner = ref<CheckboxValue[]>([...props.defaultValue]);
const controlled = computed(() => props.modelValue !== undefined);
const values = computed(() => (controlled.value ? (props.modelValue ?? []) : inner.value));

const isChecked = (value: CheckboxValue): boolean => values.value.includes(value);

const commit = (next: CheckboxValue[]): void => {
  if (!controlled.value) inner.value = next;
  emit('update:modelValue', next);
  emit('change', next);
};

const atMin = computed(() => values.value.length <= props.min);
const atMax = computed(() => values.value.length >= props.max);

const isDisabled = (value: CheckboxValue): boolean => {
  if (props.disabled) return true;
  return isChecked(value) ? atMin.value : atMax.value;
};

const isOptionDisabled = (option: CheckboxOption): boolean =>
  props.disabled || option.disabled === true || isDisabled(option.value);

const toggle = (value: CheckboxValue): void => {
  if (props.disabled) return;
  if (isChecked(value)) {
    if (atMin.value) return;
    commit(values.value.filter((item) => item !== value));
    return;
  }
  if (atMax.value) return;
  commit([...values.value, value]);
};

const selectableValues = computed(() =>
  props.options
    .filter((option) => !option.disabled && !props.disabled)
    .map((option) => option.value),
);
const allChecked = computed(
  () =>
    selectableValues.value.length > 0 && selectableValues.value.every((value) => isChecked(value)),
);
const someChecked = computed(
  () => !allChecked.value && selectableValues.value.some((value) => isChecked(value)),
);

const toggleAll = (): void => {
  if (props.disabled) return;
  if (allChecked.value) {
    commit(values.value.filter((value) => !selectableValues.value.includes(value)));
    return;
  }
  commit([...new Set([...values.value, ...selectableValues.value])]);
};
</script>

<template>
  <div
    class="u-checkbox-group"
    :class="[`u-checkbox-group--${direction}`, `u-checkbox-group--${resolvedSize}`]"
    role="group"
    :aria-label="ariaLabel || undefined"
  >
    <UCheckbox
      v-if="selectAll && selectAllLabel && options.length > 0"
      :model-value="allChecked"
      :indeterminate="someChecked"
      :disabled="disabled"
      :label="selectAllLabel"
      :size="resolvedSize"
      @update:model-value="toggleAll"
    />
    <UCheckbox
      v-for="option in options"
      :key="option.value"
      :model-value="isChecked(option.value)"
      :disabled="isOptionDisabled(option)"
      :label="option.label"
      :name="name"
      :size="resolvedSize"
      @update:model-value="toggle(option.value)"
    />
    <slot
      v-if="$slots.default"
      :is-checked="isChecked"
      :toggle="toggle"
      :is-disabled="isDisabled"
    />
  </div>
</template>

<style scoped>
.u-checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-1) var(--uilo-space-4);
  font-family: var(--uilo-font-sans);
}

.u-checkbox-group--vertical {
  flex-direction: column;
  align-items: flex-start;
  gap: var(--uilo-space-1);
}
</style>
