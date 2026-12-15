import {InputHTMLAttributes, ReactNode} from 'react';

interface InputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
	label?              : ReactNode;
	error?              : string;
	containerClassName? : string;
	labelClassName?     : string;
	inputClassName?     : string;
	wrapperClassName?   : string;
	leadingIcon?        : ReactNode;
	className?          : string;
}

function InputField({ label, required, error, containerClassName = 'contact-field', labelClassName = 'contact-label', inputClassName = 'contact-input', wrapperClassName, leadingIcon, className, id, name, ...props }: InputFieldProps) {
	const describedBy = error && name ? `${name}-error` : props['aria-describedby'];
	const input = (
		<input
			{...props}
			aria-describedby = {describedBy}
			className        = {`${inputClassName}${className ? ` ${className}` : ''}`}
			id               = {id}
			name             = {name}
			required         = {required}
		/>
	);

	return (
		<div className={containerClassName}>
			{label !== undefined && (
				<label className={labelClassName} htmlFor={id}>
					{label}{' '}
					{required && <span className="contact-label__required">*</span>}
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
				<span className="contact-field__error" id={name ? `${name}-error` : undefined}>
					<span className="material-symbols-outlined">error</span>
					{error}
				</span>
			)}
		</div>
	);
}

InputField.displayName = 'InputField';

export default InputField;