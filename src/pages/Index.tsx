import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';

const Index = () => {
  return (
    <>
      <Hero />
      <ProductGrid title="Sélection du moment" limit={6} />
    </>
  );
};

export default Index;