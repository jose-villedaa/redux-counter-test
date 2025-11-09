import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

const SLICE_NAME = "counter";

const initialState = {
    count: 0,
};

export const counterSlice = createSlice({
    name: SLICE_NAME,
    initialState,
    reducers: {
        increment: (state) => {
            state.count++;
        },
        decrement: (state) => {
            state.count--;
        },
        set: (state, action: PayloadAction<number>) => {
            // set the count to the new value
            state.count = action.payload;
        },
    }
})

export const { increment, decrement, set } = counterSlice.actions;

export default counterSlice.reducer;