import type { NumberFieldProps } from '@workspace/ui/ui/number-field';
import type {
  BaseFormFieldProps,
  FieldValueProps,
  FormFieldIconProps,
  FormFieldValidationProps,
} from '@workspace/ui/form/types';

export type BaseInputNumberProps = BaseFormFieldProps &
  FormFieldIconProps &
  Omit<NumberFieldProps, 'testId' | 'adornments'> & {
    inputRef?: (element: HTMLInputElement | null) => void;
  };

export type InputNumberProps = BaseFormFieldProps &
  FormFieldIconProps &
  FormFieldValidationProps &
  FieldValueProps<number | undefined> &
  Omit<NumberFieldProps, 'testId' | 'adornments' | 'value' | 'onValueChange' | 'name'>;
