import "./App.css";
import FlexHGrow3 from "../layout/FlexHGrow3/FlexHGrow3.js";
import FlexVGrow1 from "../layout/FlexVGrow1/FlexVGrow1.js";
import Header from "../ui/Header/Header.jsx";
import NavBar from "../ui/NavBar/NavBar.jsx";
import Footer from "../ui/Footer/Footer.jsx";
import { Route, Routes } from "react-router";
import Home from "../../pages/Home.js";
import Editor from "../../pages/Editor.js";
import Thumbnail from "../../pages/Thumbnail.js";

const App = () => {
  return (
    <FlexHGrow3>
      <Header />
      <NavBar />
      <FlexVGrow1>
        <Routes>
          <Route path="/" Component={Home}/>
          <Route path="/Thumbnail" Component={Thumbnail}/>
          <Route path="/Editor" Component={Editor}/>
          <Route path="/Editor/:id" Component={Editor}/>
        </Routes>
      </FlexVGrow1>
      <Footer />
    </FlexHGrow3>
  );
};

export default App;
