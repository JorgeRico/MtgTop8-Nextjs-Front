import { StatsSectionId } from "@/types/constants/website/stats";
import statsTypes from "@/types/constants/server/stats-types";

export const groupOrder: Array<{ id: StatsSectionId;labelKey : string; cardType?: string }> = [
    { 
        id       : 'planeswalkers',
        labelKey : 'Planeswalkers', 
        cardType : statsTypes.PLANESWALKER 
    },
    { 
        id       : 'creatures',
        labelKey : 'Creatures', 
        cardType : statsTypes.CREATURE 
    },
    { 
        id       : 'instants',
        labelKey : 'Instants', 
        cardType : statsTypes.INSTANT 
    },
    { 
        id       : 'sorceries',
        labelKey : 'Sorceries', 
        cardType : statsTypes.SORCERY 
    },
    { 
        id       : 'artifacts',
        labelKey : 'Artifacts', 
        cardType : statsTypes.ARTIFACT 
    },
    { 
        id       : 'enchantments',
        labelKey : 'Enchantments', 
        cardType : statsTypes.ENCHANTMENT 
    },
    { 
        id       : 'lands',
        labelKey : 'Lands', 
        cardType : statsTypes.LAND 
    },
    { 
        id       : 'sideboard', 
        labelKey : 'Sideboard' 
    }
];