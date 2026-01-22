import { useEffect, useState } from "react";
import api from "../services/api";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    categories: [],
  });

  const loadProducts = async () => {
    const query = new URLSearchParams({
      page,
      limit: 5,
      search: filters.search,
      categories: filters.categories.join(","),
    }).toString();

    const res = await api.get(`/products?${query}`);
    setProducts(res.data.products);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    loadProducts();
  }, [page, filters]);

  return (
    <>
      <Filters
        onApply={(f) => {
          setFilters(f);
          setPage(1);
        }}
      />
      <ProductForm onSuccess={loadProducts} />
      <ProductList products={products} reload={loadProducts} />
      <Pagination
        totalPages={totalPages}
        currentPage={page}
        onPageChange={setPage}
      />
    </>
  );
}
