import { useDispatch } from "react-redux";
import { updateCart, deleteCart } from "../reducers/cartReducer";
import { setMessage } from "../reducers/notificationReducer";

type Props = {
  index: number;
  item: {
    id: number;
    name: string;
    price: number;
    quantity: number;
  };
};

export default function CartItem({ index, item }: Props) {
  const dispatch = useDispatch();

  const handleUpdate = () => {
    if (item.quantity < 1) return;
    dispatch(updateCart({ id: item.id, quantity: item.quantity }));
    dispatch(setMessage("Update cart successfully"));
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm("Are you sure?");
    if (confirmDelete) {
      dispatch(deleteCart(item.id));
      dispatch(setMessage("Delete cart successfully"));
    }
  };

  return (
    <tr className="border-b">
      <td className="p-2 text-center">{index + 1}</td>
      <td className="p-2">{item.name}</td>
      <td className="p-2">{item.price} USD</td>
      <td className="p-2">
        <input
          type="number"
          min={1}
          value={item.quantity}
          onChange={(e) =>
            dispatch(updateCart({ id: item.id, quantity: Number(e.target.value) }))
          }
          className="w-16 border rounded px-2 py-1"
        />
      </td>
      <td className="p-2 flex gap-2">
        <button
          className="bg-sky-500 hover:bg-sky-600 text-white px-3 py-1 rounded text-sm"
          onClick={handleUpdate}
        >
          Update
        </button>
        <button
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
          onClick={handleDelete}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
