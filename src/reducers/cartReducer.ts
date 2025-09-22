import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

const savedCart = localStorage.getItem("cart");
const initialState: CartItem[] = savedCart ? JSON.parse(savedCart) : [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{ id: number; name: string; price: number; stock: number }>
    ) => {
      const item = state.find((i) => i.id === action.payload.id);
      if (item) {
        if (item.quantity < action.payload.stock) {
          item.quantity += 1;
        } else {
          alert("Số lượng sản phẩm vượt quá số lượng trong kho");
        }
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(state));
    },
    updateCart: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const item = state.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
      localStorage.setItem("cart", JSON.stringify(state));
    },
    deleteCart: (state, action: PayloadAction<number>) => {
      const newState = state.filter((i) => i.id !== action.payload);
      localStorage.setItem("cart", JSON.stringify(newState));
      return newState;
    },
  },
});

export const { addToCart, updateCart, deleteCart } = cartSlice.actions;
export default cartSlice.reducer;
