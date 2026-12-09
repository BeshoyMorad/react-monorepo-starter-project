import { useId } from 'react';
import { FieldShell, useFieldModel } from '@workspace/ui/form/shared';
import { RadioGroup, RadioGroupItem } from '@workspace/ui/ui/radio-group';
import { cn } from '@workspace/core/utils';
import type { RadioProps } from './types';

export function Radio({
  testId,
  name,
  label,
  description,
  required,
  containerClass,
  value,
  defaultValue,
  onValueChange,
  optionValue,
  disabled = false,
  className,
  id,
}: RadioProps) {
  const model = useFieldModel<string | undefined>({ name, value, defaultValue, onValueChange });
  const generatedId = useId();

  return (
    <FieldShell
      id={id ?? generatedId}
      labelMode="none"
      description={description}
      required={required}
      containerClass={containerClass}
      error={model.error}
    >
      {(control) => (
        <RadioGroup
          value={model.value ?? ''}
          onValueChange={model.setValue}
          className={cn('flex', className)}
          data-test-id={testId}
        >
          <div className="flex items-center gap-2.5">
            <RadioGroupItem
              ref={model.ref}
              id={control.id}
              aria-invalid={control['aria-invalid']}
              aria-describedby={control['aria-describedby']}
              disabled={disabled}
              data-test-id={testId}
              value={optionValue}
              onBlur={model.onBlur}
            />
            {label && (
              <label
                htmlFor={control.id}
                className={cn('text-text-default cursor-pointer text-sm select-none', {
                  'text-text-disabled cursor-default': disabled,
                  'text-text-danger': control['aria-invalid'],
                })}
              >
                {label}
              </label>
            )}
          </div>
        </RadioGroup>
      )}
    </FieldShell>
  );
}
