import { createSlice } from "@reduxjs/toolkit";
import { type ImageInterface, type MemeInterface } from "orsys-tjs-meme";
import { loadRessources, saveMeme } from "./asyncCaller";

interface IRessourcesState {
  memes: Array<MemeInterface>;
  images: Array<ImageInterface>;
}

const initState: IRessourcesState = {
  memes: [],
  images: [],
};

const ressources = createSlice({
  name: "ressources",
  initialState: initState,
  reducers: {
    update: (state, action: { type: string, payload: IRessourcesState }) => {
      state.memes = action.payload.memes;
      state.images = action.payload.images;
    },
    clear: (state) => {
      state.memes = [];
      state.images = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadRessources.fulfilled, (state, action) => {
      state.memes = action.payload.memes;
      state.images = action.payload.images;
    });
    builder.addCase(
      saveMeme.fulfilled,
      (s, a: { type: string; payload: MemeInterface }) => {
        const position = s.memes.findIndex((m) => m.id === a.payload.id);
        if (position >= 0) {
          s.memes[position] = a.payload;
        } else s.memes.push(a.payload);
      }
    );
    builder.addDefaultCase((state, action) => {
      console.log("type-->", action.type);
    });
  },
});

export const { update, clear } = ressources.actions;

const ressourcesReducer = ressources.reducer;

export default ressourcesReducer;
