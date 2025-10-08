import "./App.css";
import Button from "../ui/Button/Button.jsx";
import btnStyle from "../ui/Button/Button.module.css";

const App = () => {
  return (
    <>
      <div>Hi</div>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-start",
          columnGap: "10px",
        }}
      >
        <Button
          value="Bouton 1"
          bgColor="rgb(138, 182, 155)"
          style={{ textAlign: "left", backgroundColor: "cyan" }}
          type="reset"
        >
          <span className={btnStyle.text}>Bouton 1</span>
        </Button>
        <Button>Bouton 2</Button>
        <Button value="Bouton 3"></Button>
      </div>
    </>
  );
};

export default App;
