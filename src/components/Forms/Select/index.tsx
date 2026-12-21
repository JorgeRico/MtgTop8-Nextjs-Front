import {SelectHTMLAttributes, forwardRef} from 'react';
import {fieldClasses} from '@/components/Forms/styles';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  required?: boolean;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({label, children, required, error, className, ...props}, ref) => {
    const selectClassName = [
      fieldClasses.control,
      fieldClasses.select,
      className
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={fieldClasses.container}>
        <label className={`mb-2.5 ${fieldClasses.label}`} htmlFor={props.id}>
          {label} {required && <span className={fieldClasses.required}>*</span>}
        </label>
        <select
          className={selectClassName}
          defaultValue={props.defaultValue}
          id={props.id}
          name={props.name}
          required={required}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        {error && (
          <span className={fieldClasses.error}>
            <span
              className={`material-symbols-outlined ${fieldClasses.errorIcon}`}
            >
              error
            </span>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
