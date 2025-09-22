import ListProducts from "./shopping-cart/ListProducts";
import Cart from "./shopping-cart/Cart";
import { useSelector } from "react-redux";
import type { RootState } from "./store";
import "./index.css";
export default function App() {
  const message = useSelector((state: RootState) => state.notification);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ListProducts />
        <Cart />
      </div>

      {message && (
        <div className="mt-4 p-3 bg-green-100 text-green-700 border border-green-400 rounded">
          {message}
        </div>
      )}
    </div>
  );
}
