import "./App.css";
import FlexHGrow3 from "../layout/FlexHGrow3/FlexHGrow3.js";
import FlexVGrow1 from "../layout/FlexVGrow1/FlexVGrow1.js";
import Header from "../ui/Header/Header.jsx";
import NavBar from "../ui/NavBar/NavBar.jsx";
import Footer from "../ui/Footer/Footer.jsx";
import {
  type MemeInterface,
  type ImageInterface,
  MemeSVGViewer,
  emptyMeme,
} from "orsys-tjs-meme";
import MemeForm from "../functionnal/MemeForm/MemeForm.jsx";
import { useEffect, useState } from "react";
import { fetchImages, fetchMemes } from "../../services/fetch.js";

const App = () => {
  const [meme, setMeme] = useState<MemeInterface>(emptyMeme);
  const [images, setImages] = useState<Array<ImageInterface>>();
  const [memes, setMemes] = useState<Array<MemeInterface>>();

  useEffect(() => {
    console.log(`meme: ${JSON.stringify(meme)}`);
  }, [meme]);

  useEffect(() => {
  }, [images]);
  useEffect(() => {
  }, [memes]);

  useEffect(() => {
    const loadImages = async () => {
      const images = await fetchImages();
      setImages(images);
    };

    loadImages();

    const loadMemes = async () => {
      const memes = await fetchMemes();
      setMemes(memes);
    };

    loadMemes();
  }, []);

  return (
    <FlexHGrow3>
      <Header />
      <NavBar />
      <FlexVGrow1>
        <MemeSVGViewer basePath="" image={images ? images.find(x => x.id === meme.imageId) : undefined} meme={meme} />
        <MemeForm
          current={meme}
          memes={memes}
          images={images}
          setCurrent={(newMeme: MemeInterface) => {
            setMeme(newMeme);
          }}
        />
      </FlexVGrow1>
      <Footer />
    </FlexHGrow3>
  );
};

export default App;
