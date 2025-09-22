import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notification",
  initialState: "",
  reducers: {
    setMessage: (state, action: PayloadAction<string>) => action.payload,
    clearMessage: () => "",
  },
});

export const { setMessage, clearMessage } = notificationSlice.actions;
export default notificationSlice.reducer;
