import "./App.css";
import FlexHGrow3 from "../layout/FlexHGrow3/FlexHGrow3.js";
import FlexVGrow1 from "../layout/FlexVGrow1/FlexVGrow1.js";
import Header from "../ui/Header/Header.jsx";
import NavBar from "../ui/NavBar/NavBar.jsx";
import Footer from "../ui/Footer/Footer.jsx";
import {type MemeInterface, MemeSVGViewer, emptyMeme} from "orsys-tjs-meme";
import MemeForm from "../functionnal/MemeForm/MemeForm.jsx";
import { useEffect, useState } from "react";

const App = () => {
  const [meme, setMeme] = useState<MemeInterface>(emptyMeme);

  useEffect(() => {
    console.log(`meme: ${JSON.stringify(meme)}`);
  }, [meme]);

  return (
    <FlexHGrow3>
      <Header/>
      <NavBar/>
      <FlexVGrow1>
        <MemeSVGViewer basePath="" image={undefined} meme={meme}/>
        <MemeForm meme={meme}
          onMemeChange={(newMeme: MemeInterface) => {
            setMeme(newMeme);
          }}/>
      </FlexVGrow1>
      <Footer/>
    </FlexHGrow3>
  );
};

export default App;
