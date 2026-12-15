import { ReactNode, TextareaHTMLAttributes } from 'react';

interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> {
	label?              : ReactNode;
	error?              : string;
	containerClassName? : string;
	labelClassName?     : string;
	textareaClassName?  : string;
	wrapperClassName?   : string;
	className?          : string;
}

function TextAreaField({ label, required, error, containerClassName = 'contact-field', labelClassName = 'contact-label', textareaClassName = 'contact-input', wrapperClassName, className, id, name, rows = 5, ...props }: TextAreaFieldProps) {
	const describedBy = error && name ? `${name}-error` : props['aria-describedby'];
	const textarea = (
		<textarea
			{...props}
			aria-describedby = {describedBy}
			className        = {`${textareaClassName}${className ? ` ${className}` : ''}`}
			id               = {id}
			name             = {name}
			required         = {required}
			rows             = {rows}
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

			{wrapperClassName ? (
				<div className={wrapperClassName}>{textarea}</div>
			) : (
				textarea
			)}

			{error && (
				<span
					className="contact-field__error"
					id={name ? `${name}-error` : undefined}
				>
					<span className="material-symbols-outlined">error</span>
					{error}
				</span>
			)}
		</div>
	);
}

TextAreaField.displayName = 'TextAreaField';

export default TextAreaField;