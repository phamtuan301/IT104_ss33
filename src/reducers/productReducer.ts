import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "products",
  initialState: [
    {
    id: 1,
    name: "Pizza",
    price: 30,
    stock: 4,
    image: "https://via.placeholder.com/100x60?text=Pizza",
    description: "Lorem ipsum dolor sit amet..."
  },
  {
    id: 2,
    name: "Hamburger",
    price: 15,
    stock: 1,
    image: "https://via.placeholder.com/100x60?text=Hamburger",
    description: "Lorem ipsum dolor sit amet..."
  },
  {
    id: 3,
    name: "Bread",
    price: 20,
    stock: 1,
    image: "https://via.placeholder.com/100x60?text=Bread",
    description: "Lorem ipsum dolor sit amet..."
  },
  {
    id: 4,
    name: "Cake",
    price: 10,
    stock: 1,
    image: "https://via.placeholder.com/100x60?text=Cake",
    description: "Lorem ipsum dolor sit amet..."
  },
  ],
  reducers: {},
});

export default productSlice.reducer;
