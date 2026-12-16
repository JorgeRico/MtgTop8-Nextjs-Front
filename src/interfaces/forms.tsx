import type { ChangeEvent } from 'react';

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
