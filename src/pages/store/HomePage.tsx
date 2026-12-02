import { useEffect, useState } from 'react';
import { fetchCategories, fetchProducts } from '../../api/catalog.api';
import { SeoHead } from '../../components/seo/SeoHead';
import { HeroSplitBanner } from '../../components/home/HeroSplitBanner';
import { FeaturedChairsSection } from '../../components/home/FeaturedChairsSection';
import { EditorialSpotlightBanner } from '../../components/home/EditorialSpotlightBanner';
import { CategoryBentoSection } from '../../components/home/CategoryBentoSection';
import { CorporateVolumeBanner } from '../../components/home/CorporateVolumeBanner';
import type { Category, Product } from '../../types/models';

export function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<Product[]>([]);

  useEffect(() => {
    void fetchCategories().then(setCategories);
    void fetchProducts({ destacados: 'true', limit: 8 }).then((res) =>
      setFeatured(res.items),
    );
  }, []);

  return (
    <>
      <SeoHead
        title="JModulares | Tienda Online de Sillas Ergonómicas y Ejecutivas en Ecuador"
        description="Compra sillas ergonómicas, ejecutivas, gamer y de oficina en Ecuador con pago Payphone o por WhatsApp."
      />

      <HeroSplitBanner />
      <FeaturedChairsSection products={featured} />
      <EditorialSpotlightBanner products={featured} />
      <CategoryBentoSection categories={categories} />
      <CorporateVolumeBanner />
    </>
  );
}
