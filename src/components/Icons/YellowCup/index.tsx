import { useAssetPath } from '@/hooks/useCommon';  

const YellowCup = () => {
	const { assetPath } = useAssetPath('home');

	return (
		<img
			alt=""
			className="h-3.75 w-3.75"
			src={`${assetPath}/yellow_cup.png`}
		/>
	)
};

export default YellowCup;
