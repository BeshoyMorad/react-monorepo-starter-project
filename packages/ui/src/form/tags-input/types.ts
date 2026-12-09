import type { TagsInputProps as UITagsInputProps } from '@workspace/ui/ui/tags-input';
import type {
  BaseFormFieldProps,
  FieldValueProps,
  FormFieldValidationProps,
} from '@workspace/ui/form/types';

export type TagsInputProps = BaseFormFieldProps &
  FormFieldValidationProps &
  FieldValueProps<string[]> &
  Omit<UITagsInputProps, 'value' | 'onValueChange' | 'testId' | 'name'>;
