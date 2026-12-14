import { HTMLInputTypeAttribute } from "react";
// import "@/components/Forms/modules.css";
interface InputFieldProps {
    label: string;
    required?: boolean;
    error?: string;
    type?: HTMLInputTypeAttribute;
    placeholder?: string;
    id?: string;
    name?: string;
    defaultValue?: string;
    className?: string;
    ariaInvalid?: boolean;
    ariaDescribedBy?: string;
    rows?: number;
}

function InputField({ 
    label, 
    required, 
    error, 
    type,
    id, 
    name, 
    defaultValue,
    ariaInvalid,
    ariaDescribedBy
}: InputFieldProps) {
    
    return (
        <div className="contact-field">
            <label className="contact-label" htmlFor={id}>
                {label} {required && <span className="contact-label__required">*</span>}
            </label>
            
            <input 
                className="contact-input" 
                id={id} 
                name={name}
                defaultValue={defaultValue}
                type={type as "text" | "email"}
                aria-invalid={ariaInvalid}
                aria-describedby={ariaDescribedBy}
            />
            
            {error && (
                <span className="contact-field__error" id={`${name}-error`}>
                    <span className="material-symbols-outlined">error</span>
                    {error}
                </span>
            )}
        </div>
    );
}

InputField.displayName = "InputField";

export default InputField;
