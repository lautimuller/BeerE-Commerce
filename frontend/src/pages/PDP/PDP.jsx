import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useProductDetail from '@hooks/useProductDetail.js';
import useStockPrice from '@hooks/useStockPrice.js';
import { getIdFromSlug } from '@utils/slugify.js';
import {
  PDPHeader,
  ProductHero,
  StockPriceInfo,
  ProductDescription,
  SizeSelector,
  AddToCartBar,
} from '@components/pdp/index.js';
import { Loader, ErrorBoundary } from '@components/common/index.js';
import styles from './PDP.module.scss';

const PDPContent = () => {
  const { slug }  = useParams();
  const productId = useMemo(() => getIdFromSlug(slug), [slug]);

  const {
    data:      product,
    isLoading: isProductLoading,
    isError:   isProductError,
    error:     productError,
  } = useProductDetail(productId);

  const [selectedSku, setSelectedSku] = useState(null);

  useEffect(() => {
    if (product?.skus?.length) {
      setSelectedSku(product.skus[0].code);
    }
  }, [product]);

  const {
    data:      stockPrice,
    isLoading: isStockLoading,
  } = useStockPrice(selectedSku);

  useEffect(() => {
    if (isProductError) {
      window.alert(`Error loading product: ${productError.message}`);
    }
  }, [isProductError, productError]);

  if (isProductLoading) return <Loader fullScreen />;
  if (!product)         return null;

  return (
    <div className={styles.page}>
      <PDPHeader />

      <ProductHero
        image={product.image}
        brand={product.brand}
      />

      <div className={styles.content}>
        <StockPriceInfo
          brand={product.brand}
          origin={product.origin}
          stockPrice={stockPrice}
          isLoading={isStockLoading}
        />

        <div className={styles.divider} />

        <ProductDescription information={product.information} />

        <div className={styles.divider} />

        <SizeSelector
          skus={product.skus}
          selectedSku={selectedSku}
          onSelect={setSelectedSku}
        />
      </div>

      <AddToCartBar
        product={product}
        selectedSku={selectedSku}
        stockPrice={stockPrice}
      />
    </div>
  );
};

const PDP = () => (
  <ErrorBoundary>
    <PDPContent />
  </ErrorBoundary>
);

export default PDP;