import { useSelector } from "react-redux";
import type { RootState } from "../store";
import ProductItem from "./ProductItem";

export default function ListProducts() {
  const products = useSelector((state: RootState) => state.products);

  return (
    <div className="border rounded shadow">
      <div className="bg-blue-600 px-4 py-2 rounded-t">
        <h3 className="font-semibold text-white">List Products</h3>
      </div>
      <div>
        {products.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
