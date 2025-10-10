import "./App.css";
import FlexHGrow3 from "../layout/FlexHGrow3/FlexHGrow3.js";
import FlexVGrow1 from "../layout/FlexVGrow1/FlexVGrow1.js";
import Header from "../ui/Header/Header.jsx";
import NavBar from "../ui/NavBar/NavBar.jsx";
import Footer from "../ui/Footer/Footer.jsx";
import MemeForm from "../functionnal/MemeForm/MemeForm.store";
import MemeSVGViewer from "../ui/MemeSVGViewer/MemeSVGViewer.store";

const App = () => {
  return (
    <FlexHGrow3>
      <Header />
      <NavBar />
      <FlexVGrow1>
        <MemeSVGViewer />
        <MemeForm />
      </FlexVGrow1>
      <Footer />
    </FlexHGrow3>
  );
};

export default App;
