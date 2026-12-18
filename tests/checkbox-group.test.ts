import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';
import { UCheckboxGroup as UCheckboxGroupFromIndex } from '../src';
import UCheckboxGroup from '../src/UCheckboxGroup.vue';

const options = [
  { label: '读取', value: 'read' },
  { label: '写入', value: 'write' },
  { label: '删除', value: 'delete', disabled: true },
];

describe('UCheckboxGroup', () => {
  it('渲染选项并建立组语义', () => {
    const wrapper = mount(UCheckboxGroup, {
      props: { options, ariaLabel: '权限范围' },
    });
    expect(wrapper.attributes('role')).toBe('group');
    expect(wrapper.attributes('aria-label')).toBe('权限范围');
    expect(wrapper.findAll('.u-checkbox')).toHaveLength(3);
    expect(wrapper.text()).toContain('读取');
  });

  it('点击选项更新选中集合并派发事件', async () => {
    const wrapper = mount(UCheckboxGroup, {
      props: { options, modelValue: ['read'] },
    });
    await wrapper.findAll('input')[1].setValue(true);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['read', 'write']]);
    expect(wrapper.emitted('change')?.at(-1)).toEqual([['read', 'write']]);
  });

  it('受控时不在内部修改选中状态', async () => {
    const wrapper = mount(UCheckboxGroup, {
      props: { options, modelValue: ['read'] },
    });
    await wrapper.findAll('input')[1].setValue(true);
    expect(wrapper.findAllComponents(UCheckbox)[1].props('modelValue')).toBe(false);
  });

  it('非受控时使用 defaultValue 并内部更新', async () => {
    const wrapper = mount(UCheckboxGroup, {
      props: { options, defaultValue: ['read'] },
    });
    expect((wrapper.findAll('input')[0].element as HTMLInputElement).checked).toBe(true);
    await wrapper.findAll('input')[1].setValue(true);
    expect((wrapper.findAll('input')[1].element as HTMLInputElement).checked).toBe(true);
  });

  it('禁用选项与整组禁用不可交互', () => {
    const wrapper = mount(UCheckboxGroup, {
      props: { options, modelValue: [] },
    });
    expect(wrapper.findAll('input')[2].attributes('disabled')).toBeDefined();

    const allDisabled = mount(UCheckboxGroup, {
      props: { options, modelValue: [], disabled: true },
    });
    expect(
      allDisabled.findAll('input').every((input) => input.attributes('disabled') !== undefined),
    ).toBe(true);
  });

  it('遵守最少与最多选择限制', () => {
    const atMin = mount(UCheckboxGroup, {
      props: { options, modelValue: ['read'], min: 1 },
    });
    expect(atMin.findAll('input')[0].attributes('disabled')).toBeDefined();
    expect(atMin.findAll('input')[1].attributes('disabled')).toBeUndefined();

    const atMax = mount(UCheckboxGroup, {
      props: { options, modelValue: ['read'], max: 1 },
    });
    expect(atMax.findAll('input')[0].attributes('disabled')).toBeUndefined();
    expect(atMax.findAll('input')[1].attributes('disabled')).toBeDefined();
  });

  it('全选与半选状态', async () => {
    const wrapper = mount(UCheckboxGroup, {
      props: { options, modelValue: ['read'], selectAll: true, selectAllLabel: '全选' },
    });
    const inputs = wrapper.findAll('input');
    expect(inputs).toHaveLength(4);
    expect((inputs[0].element as HTMLInputElement).indeterminate).toBe(true);

    await inputs[0].setValue(true);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['read', 'write']]);
  });

  it('自定义插槽获得选中与禁用状态', async () => {
    const wrapper = mount(UCheckboxGroup, {
      props: { modelValue: ['a'], min: 1 },
      slots: {
        default: (slotProps: {
          isChecked: (value: string) => boolean;
          toggle: (value: string) => void;
          isDisabled: (value: string) => boolean;
        }) =>
          h(UCheckbox, {
            modelValue: slotProps.isChecked('a'),
            disabled: slotProps.isDisabled('a'),
            label: '自定义',
            'onUpdate:modelValue': () => slotProps.toggle('a'),
          }),
      },
    });
    const checkbox = wrapper.findComponent(UCheckbox);
    expect(checkbox.props('modelValue')).toBe(true);
    expect(checkbox.props('disabled')).toBe(true);
  });

  it('自定义插槽 toggle 可取消选中并遵守最少选择', async () => {
    const slot = (slotProps: {
      isChecked: (value: string) => boolean;
      toggle: (value: string) => void;
      isDisabled: (value: string) => boolean;
    }) =>
      h(UCheckbox, {
        modelValue: slotProps.isChecked('a'),
        label: '自定义',
        'onUpdate:modelValue': () => slotProps.toggle('a'),
      });

    const removable = mount(UCheckboxGroup, {
      props: { modelValue: ['a'] },
      slots: { default: slot },
    });
    await removable.find('input').setValue(false);
    expect(removable.emitted('update:modelValue')?.at(-1)).toEqual([[]]);
    expect(removable.emitted('change')?.at(-1)).toEqual([[]]);

    const pinned = mount(UCheckboxGroup, {
      props: { modelValue: ['a'], min: 1 },
      slots: { default: slot },
    });
    await pinned.find('input').setValue(false);
    expect(pinned.emitted('update:modelValue')).toBeUndefined();
  });

  it('全选在全部选中时取消可选项', async () => {
    const wrapper = mount(UCheckboxGroup, {
      props: {
        options,
        modelValue: ['read', 'write'],
        selectAll: true,
        selectAllLabel: '全选',
      },
    });
    const selectAllInput = wrapper.findAll('input')[0];
    expect((selectAllInput.element as HTMLInputElement).checked).toBe(true);
    await selectAllInput.setValue(false);
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[]]);
    expect(wrapper.emitted('change')?.at(-1)).toEqual([[]]);
  });

  it('包入口导出组件', () => {
    expect(UCheckboxGroupFromIndex).toBe(UCheckboxGroup);
  });
});
