import { useSelector } from "react-redux";
import type { RootState } from "../store";
import CartItem from "./CartItem";

export default function Cart() {
  const cart = useSelector((state: RootState) => state.cart);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="border rounded shadow bg-red-50">
      <div className="bg-red-200 px-4 py-2 rounded-t">
        <h3 className="font-semibold text-red-800">Your Cart</h3>
      </div>
      <div className="p-4">
        {cart.length === 0 ? (
          <p className="text-gray-500">Empty product in your cart</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2 border">STT</th>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Price</th>
                <th className="p-2 border">Quantity</th>
                <th className="p-2 border w-40">Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => (
                <CartItem key={item.id} index={index} item={item} />
              ))}
            </tbody>
          </table>
        )}

        <p className="mt-3 text-gray-700">
          There are <b>{cart.length}</b> items in your shopping cart.
        </p>
        <h4 className="mt-2 text-xl font-bold text-red-600">{totalPrice} USD</h4>
      </div>
    </div>
  );
}
