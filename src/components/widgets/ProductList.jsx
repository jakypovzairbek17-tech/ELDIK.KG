import { useApp } from '@/context/AppContext.jsx';
import ProductCard from '@/components/catalog/ProductCard.jsx';

/** Home-page carousel: products filtered by the hit / new / sale tab. */
export default function ProductList() {
  const { A } = useApp();
  return A.visible().map(([p, i]) => <ProductCard key={p.a} p={p} i={i} />);
}
