import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";
import styles from "@/components/ProductGrid.module.css";

export default function ProductsPage() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Our Products</h1>
      <div className={styles.gridContainer}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
