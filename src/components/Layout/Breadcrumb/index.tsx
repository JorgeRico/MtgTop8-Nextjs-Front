import Link from "next/link";
import { Fragment } from "react";
import { BreadcrumbNavType } from "@/types/constants/breadcrumb";

const BreadcrumbNav = ({ ariaLabel = "Breadcrumb", className = "", items }: BreadcrumbNavType) => {
    return (
        <nav
            aria-label={ariaLabel}
            className={`flex items-center gap-1 text-xs leading-4 font-normal text-slate-200 [font-family:'Inter:Regular',sans-serif] ${className}`.trim()}
        >
            {items.map((item, index) => {
                const isCurrent = index === items.length - 1;

                return (
                    <Fragment key={`${item.label}-${index}`}>
                        {index > 0 && <span aria-hidden="true" className="text-[#36393f]">/</span>}
                        {item.href && !isCurrent ? (
                            <Link className="flex items-center gap-1 text-slate-200 no-underline transition-colors duration-150 hover:text-primary" href={item.href}>
                                {item.icon && <span className="material-symbols-outlined text-[16px]">{item.icon}</span>}
                                <span>{item.label}</span>
                            </Link>
                        ) : (
                            <span
                                aria-current={isCurrent ? "page" : undefined}
                                className={isCurrent ? "text-size-11 font-bold uppercase leading-14 tracking-[0.05em] text-slate-200 [font-family:'Inter:Bold',sans-serif]" : "text-slate-200"}
                            >
                                {item.label}
                            </span>
                        )}
                    </Fragment>
                );
            })}
        </nav>
    );
};

export default BreadcrumbNav;
