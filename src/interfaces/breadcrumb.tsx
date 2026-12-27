import type { ReactNode } from 'react';

export interface BreadcrumbLoadingType {
    component : ReactNode;
    loading   : boolean;
};

export interface BreadcrumbTournamentType {
    title    : string;
    date     : string;
    endpoint : string;
};

export interface BreadcrumbSimpleType {
    title?  : string | null;
    isHome? : boolean;
}

export interface BreadcrumbTitleLinkType {
    endpoint : string;
    title    : string;
};

export interface BreadcrumbItemType {
    label : string;
    href? : string;
    icon? : string;
};

export interface BreadcrumbNavType {
    ariaLabel? : string;
    className? : string;
    items      : BreadcrumbItemType[];
};

export interface BreadcrumbItemProps {
    item  : BreadcrumbItemType;
    index : number;
    total : number;
}; 