import { SelectHTMLAttributes, forwardRef } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label     : string;
    required? : boolean;
    error?    : string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, children, required, error, className, ...props }, ref) => {
        return (
            <div className="contact-field">
                <label className="contact-label" htmlFor={props.id}>
                    {label} {required && <span className="contact-label__required">*</span>}
                </label>
                <select
                    className    = {`contact-select ${className || ""}`.trim()}
                    defaultValue = {props.defaultValue}
                    id           = {props.id}
                    name         = {props.name}
                    required     = {required}
                    ref          = {ref}
                    {...props}
                >
                    {children}
                </select>
                {error && (
                    <span className="contact-field__error">
                        <span className="material-symbols-outlined">error</span>
                        {error}
                    </span>
                )}
            </div>
        );
    }
);

Select.displayName = "Select";

export default Select;