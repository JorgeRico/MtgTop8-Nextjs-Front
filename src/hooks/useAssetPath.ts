const useAssetPath = (section = 'home') => {
	const assetPath = `/images/${section}`;

	return {
		assetPath,
		assetPathPrefix: assetPath,
		asset: (fileName: string) => `${assetPath}/${fileName}`
	};
};

export default useAssetPath;
