import type { BaseInputTextProps, InputTextProps } from '@workspace/ui/form/input-text/types';

interface PasswordLabels {
  showLabel?: string;
  hideLabel?: string;
}

export type BaseInputPasswordProps = Omit<BaseInputTextProps, 'type' | 'endSlot'> & PasswordLabels;
export type InputPasswordProps = Omit<InputTextProps, 'type' | 'endSlot'> & PasswordLabels;
