import { InputFieldProps } from '@/interfaces/utils/forms';
import { fieldClasses } from '@/components/Forms/styles';

function InputField({
  label,
  required,
  error,
  containerClassName = fieldClasses.container,
  labelClassName = fieldClasses.label,
  inputClassName = fieldClasses.control,
  wrapperClassName,
  leadingIcon,
  className,
  id,
  name,
  ...props
}: InputFieldProps) {
  const describedBy =
    error && name ? `${name}-error` : props['aria-describedby'];
  const input = (
    <input
      {...props}
      aria-describedby={describedBy}
      className={`${inputClassName}${className ? ` ${className}` : ''}`}
      id={id}
      name={name}
      required={required}
    />
  );

  return (
    <div className={containerClassName}>
      {label !== undefined && (
        <label className={`mb-2.5 ${labelClassName}`} htmlFor={id}>
          {label} {required && <span className={fieldClasses.required}>*</span>}
        </label>
      )}

      {leadingIcon || wrapperClassName ? (
        <div className={wrapperClassName ?? 'relative flex items-center'}>
          {leadingIcon}
          {input}
        </div>
      ) : (
        input
      )}

      {error && (
        <span
          className={fieldClasses.error}
          id={name ? `${name}-error` : undefined}
        >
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

InputField.displayName = 'InputField';

export default InputField;
