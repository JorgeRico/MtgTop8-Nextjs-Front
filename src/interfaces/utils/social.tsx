import type { ComponentType } from 'react';
import type { IconProps } from '@/components/Icons/types';

export interface SocialLinkType {
    label        : string;
    href         : string;
    Icon         : ComponentType<IconProps>;
    className    : string;
    name         : string;
    detail       : string;
    label_footer : string;
    iconWidth    : number;
    iconHeight   : number;
    accent       : string;
    tint         : string;
    nodeId       : string;
    class_name   : string;
}