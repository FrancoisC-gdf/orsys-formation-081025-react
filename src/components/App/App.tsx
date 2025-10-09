import "./App.css";
import Button from "../ui/Button/Button.js";
import btnStyle from "../ui/Button/Button.module.css";

const App = () => {
  const onClick = (event) => {
    console.log(event.nativeEvent);
    console.log(`Alt key: ${event.altKey}`);
  };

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
          onClickAction={onClick}
        >
          <span className={btnStyle.text}>Bouton 1</span>
        </Button>
        <Button
          clickAction={(str) => {
            console.log(str);
          }}
        >
          Bouton 2
        </Button>
        <Button value="Bouton 3"></Button>
      </div>
    </>
  );
};

export default App;
