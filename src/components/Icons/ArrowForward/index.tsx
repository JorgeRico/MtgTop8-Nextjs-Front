import { useAssetPath } from '@/hooks/useCommon';

const ArrowForward = () => {
    const { assetPath } = useAssetPath('home');
    
    return (
        <img src={`${assetPath}/full_arrow_forward.png`} alt="" className="pt-1 pb-0.5 pl-0.75"/>
    );
};

export default ArrowForward;