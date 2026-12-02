import type {
  Props as UCheckboxGroupProps,
  Emits as UCheckboxGroupEmits,
  Slots as UCheckboxGroupSlots,
} from './UCheckboxGroup.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';


declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UCheckboxGroup?: UiloComponentDefault<
      UCheckboxGroupProps,
      UCheckboxGroupEmits,
      UCheckboxGroupSlots
    >;
  }
}
