import {
  API_SERVER_URL,
  API_SERVER_MEMES,
  API_SERVER_IMAGE,
} from "../config/constantes.js";

export const fetchImages = async () => {
  return await fetchData(`${API_SERVER_URL}/${API_SERVER_IMAGE}`);
};
export const fetchMemes = async () => {
  return await fetchData(`${API_SERVER_URL}/${API_SERVER_MEMES}`);
};

export const fetchData = async (url) => {
  try {
    const response = await fetch(`${url}`);
    if (!response.ok) throw new Error("Network response was not ok");
    return await response.json();
  } catch (error) {
    console.error("Fetch error:", error);
  }
};

export const saveMeme = async (meme) => {
  return await saveData(
    meme.id
      ? `${API_SERVER_URL}/${API_SERVER_MEMES}/${meme.id}`
      : `${API_SERVER_URL}/${API_SERVER_MEMES}`,
    meme
  );
};

export const saveData = async (url, meme) => {
  try {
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
};
