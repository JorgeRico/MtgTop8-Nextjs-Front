import Link from "next/link";
import { Fragment } from "react";
import { BreadcrumbNavType, BreadcrumbItemProps } from "@/interfaces/breadcrumb";
import Home from "@/components/Icons/Home";

const BreadcrumbNav = ({ ariaLabel = "Breadcrumb", className = "", items }: BreadcrumbNavType) => {

    const Item = ({item, index, total}: BreadcrumbItemProps) => {
        const isCurrent = index === total - 1;

        return (
            <Fragment key={`${item.label}-${index}`}>
                {index > 0 && 
                    <span aria-hidden="true" className="px-1">/</span>
                }
                {item.href && !isCurrent ? (
                    <Link className="flex items-center gap-1 text-size-11 text-slate-200 no-underline transition-colors duration-150 hover:text-primary" href={item.href}>
                        {item.icon && <Home className="mb-1.5 mr-1"></Home>}
                        <span>{item.label}</span>
                    </Link>
                ) : (
                    <span
                        aria-current={isCurrent ? "page" : undefined}
                        className={isCurrent ? "text-size-11 font-bold uppercase leading-14 tracking-wider text-slate-200 font-inter-bold" : "text-slate-200"}
                    >
                        {item.label}
                    </span>
                )}
            </Fragment>
        )
    }
    return (
        <nav aria-label={ariaLabel} className={`flex items-center gap-1 text-xs leading-4 font-bold text-slate-200 font-inter-regular ${className}`.trim()}>
            {items.map((item, index) => (
                <Item 
                    key   = {index}
                    item  = {item}
                    index = {index}
                    total = {items.length}
                />
            ))}
        </nav>
    );
};

export default BreadcrumbNav;
