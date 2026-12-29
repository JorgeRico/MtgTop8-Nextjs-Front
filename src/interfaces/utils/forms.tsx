import type { ButtonHTMLAttributes, ChangeEvent, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

export interface InputFormType {
    name         : string;
    type         : string;
    placeholder  : string;
    label        : string;
    value        : string;
    handleChange : (e: ChangeEvent<HTMLInputElement>) => void;
}

export interface TextareaFormType {
    name         : string;
    placeholder  : string;
    label        : string;
    value        : string;
    handleChange : (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

export interface ErrorMessageFormType {
    message: string;
}

export interface SendObjectType {
    name     : string;
    message  : string;
    reply_to : string;
}

export interface ContactSuccessToastProps {
    visible: boolean;
}

export interface ContactErrorToastProps {
    visible: boolean;
}

export interface TextAreaFieldProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'className'
> {
  label?: ReactNode;
  error?: string;
  containerClassName?: string;
  labelClassName?: string;
  textareaClassName?: string;
  wrapperClassName?: string;
  className?: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label     : string;
  required? : boolean;
  error?    : string;
}

export interface InputFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'className'
> {
  label?: ReactNode;
  error?: string;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  wrapperClassName?: string;
  leadingIcon?: ReactNode;
  className?: string;
}

export type ActionButtonVariant = 'primary' | 'secondary';

export interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant                : ActionButtonVariant;
    leadingIcon?           : string;
    leadingIconClassName?  : string;
    trailingIcon?          : string;
    trailingIconClassName? : string;
    children               : ReactNode;
}