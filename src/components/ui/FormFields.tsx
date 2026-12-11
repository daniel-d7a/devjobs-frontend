'use client';

import { ErrorMessage, Field, useField } from 'formik';

const baseInputClass =
  'mt-1.5 w-full rounded-lg border px-3 py-2 text-sm text-[#09090b] placeholder:text-[#a1a1aa] focus:outline-none';

function getFieldStateClass(hasError: boolean): string {
  return hasError
    ? 'border-[#dc2626] bg-white'
    : 'border-[#e4e4e7] bg-[#fafaf9] focus:border-[#2563eb] focus:bg-white';
}

interface FormInputProps {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  mono?: boolean;
}

export function FormInput({
  name,
  label,
  type = 'text',
  placeholder,
  autoComplete,
  mono = false,
}: FormInputProps) {
  const [, meta] = useField(name);
  const hasError = Boolean(meta.touched && meta.error);

  return (
    <div>
      <label htmlFor={name} className="block text-xs font-medium text-[#09090b]">
        {label}
      </label>
      <Field
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`${baseInputClass} ${mono ? 'font-mono' : ''} ${getFieldStateClass(hasError)}`}
      />
      <ErrorMessage
        name={name}
        component="p"
        className="mt-1 text-xs text-[#dc2626]"
      />
    </div>
  );
}

interface FormTextareaProps {
  name: string;
  label: string;
  rows?: number;
  placeholder?: string;
}

export function FormTextarea({
  name,
  label,
  rows = 4,
  placeholder,
}: FormTextareaProps) {
  const [, meta] = useField(name);
  const hasError = Boolean(meta.touched && meta.error);

  return (
    <div>
      <label htmlFor={name} className="block text-xs font-medium text-[#09090b]">
        {label}
      </label>
      <Field
        as="textarea"
        id={name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        className={`${baseInputClass} ${getFieldStateClass(hasError)}`}
      />
      <ErrorMessage
        name={name}
        component="p"
        className="mt-1 text-xs text-[#dc2626]"
      />
    </div>
  );
}

interface FormSelectOption {
  value: string;
  label: string;
}

interface FormSelectProps {
  name: string;
  label: string;
  options: FormSelectOption[];
}

export function FormSelect({ name, label, options }: FormSelectProps) {
  const [, meta] = useField(name);
  const hasError = Boolean(meta.touched && meta.error);

  return (
    <div>
      <label htmlFor={name} className="block text-xs font-medium text-[#09090b]">
        {label}
      </label>
      <Field
        as="select"
        id={name}
        name={name}
        className={`${baseInputClass} ${getFieldStateClass(hasError)}`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Field>
      <ErrorMessage
        name={name}
        component="p"
        className="mt-1 text-xs text-[#dc2626]"
      />
    </div>
  );
}

interface FormCheckboxProps {
  name: string;
  label: string;
}

export function FormCheckbox({ name, label }: FormCheckboxProps) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 pb-2.5 text-xs font-medium text-[#09090b]">
      <Field
        type="checkbox"
        name={name}
        className="h-4 w-4 rounded border-[#e4e4e7] accent-[#2563eb]"
      />
      {label}
    </label>
  );
}
