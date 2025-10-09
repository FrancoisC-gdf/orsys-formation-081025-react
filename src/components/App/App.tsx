import "./App.css";
import Button from "../ui/Button/Button.js";
import { useState, useEffect } from "react";

const App = () => {
  const [cmpt, setCmpt] = useState(-1);

  useEffect(() => {
    console.log(`useEffect []: ${cmpt}`);
    setCmpt(0);
  }, []);

  useEffect(() => {
    console.log(`useEffect any 1`);
  });
  useEffect(() => {
    if (cmpt) {
      console.log(`useEffect cmpt: ${cmpt}`);
    }
  }, [cmpt]);

  useEffect(() => {
    console.log(`useEffect any 2`);
  });

  return (
    <div>
      <div style={{ textAlign: "center" }}>Valeur du count: {cmpt}</div>
      <Button
        clickAction={() => {
          setCmpt(cmpt + 1);
          console.log(cmpt);
        }}
      >
        <span>
        +1
        </span>
      </Button>
      <Button
        bgColor="rgb(138, 182, 155)"
        clickAction={() => {
          setCmpt(cmpt - 1);
          console.log(cmpt);
        }}
      >
        -1
      </Button>
    </div>
  );
};

export default App;
