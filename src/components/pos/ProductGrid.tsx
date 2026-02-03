import { useEffect, useMemo, useState } from "react";
import api from "../../api/api";
import CategoryTabs from "./CategoryTabs";
import SearchBar from "./SearchBar";
import { Product } from "../../types/product";

interface Props {
  onAdd: (product: Product) => void;
}

export default function ProductGrid({ onAdd }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  

  /* ======================
     Load products
  ====================== */
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const res = await api.get("/products");
      setProducts(res.data);
      setLoading(false);
    };

    load();
  }, []);

  /* ======================
     Categories (ordenadas)
  ====================== */
  const categories = useMemo(() => {
    return [...new Set(products.map(p => p.category).filter(Boolean))]
      .sort();
  }, [products]);

  /* ======================
     Filtros optimizados
  ====================== */
  const filtered = useMemo(() => {
    return products.filter(p => {
      if (!p.active) return false;

      const matchCategory = category ? p.category === category : true;
      const matchSearch = p.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [products, category, search]);

  /* ======================
     Loading state
  ====================== */
  if (loading) {
    return (
      <div className="kiosk-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton-card" />
        ))}
      </div>
    );
  }

  /* ======================
     Render
  ====================== */
  return (
    <>
      <SearchBar value={search} onChange={setSearch} />

      <CategoryTabs
        categories={categories}
        active={category}
        setActive={setCategory}
      />

      <div className="kiosk-grid">
        {filtered.map(p => (
          <button
            key={p.id}
            onClick={() => onAdd(p)}
            className="
              product-btn
              active:scale-95
              transition-transform
              shadow-lg
            "
          >
            {p.image && (
              <img
                src={p.image}
                alt={p.name}
                className="w-12 h-12 object-cover mb-2 rounded"
              />
            )}

            <span>{p.name}</span>

            <strong>${Number(p.price).toFixed(2)}</strong>
          </button>
        ))}
      </div>
    </>
  );
}
