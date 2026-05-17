import { useState, useMemo, useCallback } from 'react';

const useProductConfig = (product) => {
  const [selectedStorage, setSelectedStorage] = useState(product?.defaultStorage || '');
  const [selectedNetwork, setSelectedNetwork] = useState(product?.defaultNetwork || '');
  const [selectedCondition, setSelectedCondition] = useState(product?.defaultCondition || '');

  const currentPrice = useMemo(() => {
    if (!product) return 0;
    const condition = product.condition.find((c) => c.label === selectedCondition);
    return condition ? condition.price : product.offerPrice;
  }, [product, selectedCondition]);

  const conditionDetails = useMemo(() => {
    if (!product || !product.conditionDetails) return null;
    return product.conditionDetails[selectedCondition] || product.conditionDetails['Excellent'];
  }, [product, selectedCondition]);

  const handleStorageChange = useCallback((storage) => {
    setSelectedStorage(storage);
  }, []);

  const handleNetworkChange = useCallback((network) => {
    setSelectedNetwork(network);
  }, []);

  const handleConditionChange = useCallback((condition) => {
    setSelectedCondition(condition);
  }, []);

  return {
    selectedStorage,
    selectedNetwork,
    selectedCondition,
    currentPrice,
    conditionDetails,
    handleStorageChange,
    handleNetworkChange,
    handleConditionChange,
  };
};

export default useProductConfig;
