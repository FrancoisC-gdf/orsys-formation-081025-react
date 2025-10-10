import { createSlice } from "@reduxjs/toolkit";
import { emptyMeme, type MemeInterface } from "orsys-tjs-meme";
import { saveMeme } from "./asyncCaller";

const initState = {
  meme: emptyMeme,
};

const current = createSlice({
  name: "current",
  initialState: initState,
  reducers: {
    update: (state, action: { type: string; payload: MemeInterface }) => {
      state.meme = action.payload;
    },
    clear: (state) => {
      state.meme = emptyMeme;
    },
  },
  extraReducers(builder) {
      builder.addCase(saveMeme.fulfilled,(s,a)=>{
        console.log()
        s.meme=a.payload
      })
  },
});

export const { update, clear } = current.actions;

const currentReducer = current.reducer;

export default currentReducer;
