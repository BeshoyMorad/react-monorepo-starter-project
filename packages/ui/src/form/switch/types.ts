import type { BaseCheckboxProps, CheckboxProps } from '@workspace/ui/form/checkbox/types';

export type BaseSwitchProps = Omit<BaseCheckboxProps, 'shape'>;
export type SwitchProps = Omit<CheckboxProps, 'shape'>;
