import { memo, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Layout } from '../../../components/layout';
import { NotFoundMessage } from '../../../components/common';
import ProductHeader from './ProductHeader';
import ProductConfiguration from './ProductConfiguration';
import TradeInSteps from './TradeInSteps';
import CustomerReviews from './CustomerReviews';
import FAQSection from './FAQSection';
import BlogSection from './BlogSection';
import { products, reviews, faqData, blogPosts } from '../../../utilities/products';
import { useProductConfig } from '../../../hooks';
import { phoneImage } from '../../../assets';

const ProductDetailPage = memo(() => {
  const { id } = useParams();

  const product = useMemo(() => {
    return products.find((p) => p.id === parseInt(id));
  }, [id]);

  const {
    selectedStorage,
    selectedNetwork,
    selectedCondition,
    currentPrice,
    conditionDetails,
    handleStorageChange,
    handleNetworkChange,
    handleConditionChange,
  } = useProductConfig(product);

  if (!product) {
    return (
      <Layout>
        <NotFoundMessage
          title="Product not found"
          buttonText="Back to Products"
          navigateTo="/products"
        />
      </Layout>
    );
  }

  return (
    <Layout>
      <ProductHeader
        name={product.name}
        image={phoneImage}
        selectedStorage={selectedStorage}
        selectedNetwork={selectedNetwork}
        selectedCondition={selectedCondition}
        currency={product.currency}
        price={currentPrice}
      />

      <ProductConfiguration
        product={product}
        selectedStorage={selectedStorage}
        selectedNetwork={selectedNetwork}
        selectedCondition={selectedCondition}
        conditionDetails={conditionDetails}
        currentPrice={currentPrice}
        onStorageChange={handleStorageChange}
        onNetworkChange={handleNetworkChange}
        onConditionChange={handleConditionChange}
      />

      <TradeInSteps />

      <CustomerReviews reviews={reviews} />

      <FAQSection faqData={faqData} />

      <BlogSection blogPosts={blogPosts} />
    </Layout>
  );
});

ProductDetailPage.displayName = 'ProductDetailPage';

export default ProductDetailPage;
