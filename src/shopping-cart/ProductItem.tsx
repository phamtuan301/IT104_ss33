import { useDispatch } from "react-redux";
import { addToCart } from "../reducers/cartReducer";
import { setMessage } from "../reducers/notificationReducer";

type Props = {
  product: {
    id: number;
    name: string;
    description: string;
    image: string;
    price: number;
    stock: number;
  };
};

export default function ProductItem({ product }: Props) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (product.stock <= 0) {
      dispatch(setMessage("Sản phẩm đã hết hàng"));
      return;
    }
    dispatch(addToCart(product));
  };

  return (
    <div className="flex items-center gap-4 border-b p-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-28 h-20 object-cover rounded"
      />
      <div className="flex-1">
        <h4 className="font-semibold text-lg">{product.name}</h4>
        <p className="text-gray-600 text-sm">{product.description}</p>
      </div>
      {product.stock === 0 ? (
        <button className="bg-gray-400 text-white px-4 py-2 rounded cursor-not-allowed">
          {product.price} USD
        </button>
      ) : (
        <button
          onClick={handleAdd}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded font-medium"
        >
          {product.price} USD
        </button>
      )}
    </div>
  );
}
