import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  API_SERVER_URL,
  API_SERVER_MEMES,
  API_SERVER_IMAGE,
} from "../config/constantes.js";
import type { MemeInterface } from "orsys-tjs-meme";

export const loadRessources = createAsyncThunk("ressources/load", async () => {
    console.log("createAsyncThunk ressources/load");
  const images = await fetch(`${API_SERVER_URL}/${API_SERVER_IMAGE}`);
  const memes = await fetch(`${API_SERVER_URL}/${API_SERVER_MEMES}`);

  const syncPromise = await Promise.all([images, memes]);
  return {
    images: await syncPromise[0].json(),
    memes: await syncPromise[1].json(),
  };
});

export const saveMeme = createAsyncThunk(
  "current/save",
  async (meme: MemeInterface) => {
    try {
      console.log("createAsyncThunk current/save");
      const url = meme.id
        ? `${API_SERVER_URL}/${API_SERVER_MEMES}/${meme.id}`
        : `${API_SERVER_URL}/${API_SERVER_MEMES}`;
      const response = await fetch(`${url}`, {
        method: meme.id ? "PUT" : "POST",
        headers: {
          Content_Type: "application/json",
        },
        body: JSON.stringify(meme),
      });
      if (!response.ok) throw new Error("Network response was not ok");
      return await response.json();
    } catch (error) {
      console.error("Fetch error:", error);
    }
  }
);
