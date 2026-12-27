import { fieldClasses } from '@/components/Forms/styles';
import { TextAreaFieldProps } from '@/interfaces/utils/forms'; 

function TextAreaField({
  label,
  required,
  error,
  containerClassName = fieldClasses.container,
  labelClassName = fieldClasses.label,
  textareaClassName = fieldClasses.control,
  wrapperClassName,
  className,
  id,
  name,
  rows = 5,
  ...props
}: TextAreaFieldProps) {
  const describedBy =
    error && name ? `${name}-error` : props['aria-describedby'];
  const textarea = (
    <textarea
      {...props}
      aria-describedby={describedBy}
      className={`${textareaClassName}${className ? ` ${className}` : ''}`}
      id={id}
      name={name}
      required={required}
      rows={rows}
    />
  );

  return (
    <div className={containerClassName}>
      {label !== undefined && (
        <label className={`mb-2.5 ${labelClassName}`} htmlFor={id}>
          {label} {required && <span className={fieldClasses.required}>*</span>}
        </label>
      )}

      {wrapperClassName ? (
        <div className={wrapperClassName}>{textarea}</div>
      ) : (
        textarea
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

TextAreaField.displayName = 'TextAreaField';

export default TextAreaField;
