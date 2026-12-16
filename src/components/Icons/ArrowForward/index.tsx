import { useAssetPath } from '@/hooks/useCommon';

const ArrowForward = () => {
    const { assetPath } = useAssetPath('home');
    
    return (
        <img src={`${assetPath}/full_arrow_forward.png`} alt="" style={{padding: '4px 0px 2px 3px'}}/>
    );
};

export default ArrowForward;