'use client';

import ArrowForward from '@/components/Icons/ArrowForward';
import ContentCopy from '@/components/Icons/ContentCopy';
import PictureAsPdf from '@/components/Icons/PictureAsPdf';
import Print from '@/components/Icons/Print';
import {ButtonHTMLAttributes, ReactNode} from 'react';

type ActionButtonVariant = 'primary' | 'secondary';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant                : ActionButtonVariant;
	leadingIcon?           : string;
	leadingIconClassName?  : string;
	trailingIcon?          : string;
	trailingIconClassName? : string;
	children               : ReactNode;
}

const variantClasses: Record<ActionButtonVariant, string> = {
	primary   : 'group relative inline-flex items-center justify-center gap-3 px-space-xl py-3.5 rounded-lg bg-primary-container text-white font-headline-sm text-body-lg font-bold shadow-orange-glow-lg hover:bg-orange-600 hover:shadow-orange-glow-xl active:scale-99 transition-all',
	secondary : 'flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-space-md py-3 rounded-lg bg-surface-elevated text-mana-white font-label-lg text-label-lg hover:bg-surface-container-high transition-all shadow-sm'
};

const ActionButton = ({ variant, leadingIcon, leadingIconClassName = 'text-size-18', trailingIcon, trailingIconClassName = 'text-size-18', children, className = '', type = 'button', ...props }: ActionButtonProps) => (
	<button
		className = {`${variantClasses[variant]}${className ? ` ${className}` : ''}`}
		type      = {type}
		{...props}
	>
		{leadingIcon == "picture_as_pdf" && (
			<PictureAsPdf className={leadingIconClassName}></PictureAsPdf>
		)}

		{leadingIcon == "content_copy" && (
			<ContentCopy className={leadingIconClassName}></ContentCopy>
		)}

		{leadingIcon == "print" && (
			<Print className={leadingIconClassName}></Print>
		)}

		<span>{children}</span>
	</button>
);

export default ActionButton;