import React, { useState, useEffect } from "react";
import btnStyle from "./Button.module.css";

type ButtonProps = {
  style?: object;
  bgColor?: "rgb(138, 182, 155)" | "red" | "cyan";
  value?: string;
  type?: "button" | "reset" | "submit";
  children?: string | React.ReactElement | Array<string | React.ReactElement>;
  onClickAction?: (event) => void;
  clickAction?: (str: string) => void;
};

interface IButtonProps {
  style?: object;
  bgColor?: "rgb(138, 182, 155)" | "red" | "cyan";
  value?: string;
  type?: "button" | "reset" | "submit";
  children?: string | React.ReactElement | Array<string | React.ReactElement>;
  onClickAction?: (event) => void;
  clickAction?: (str: string) => void;
}

const Button: React.FC<IButtonProps> = ({
  children,
  style,
  bgColor,
  value,
  type = "button",
  onClickAction,
  clickAction,
}: ButtonProps) => {

  const [buttonClass, setButtonClass] = useState(btnStyle.Button);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    setTimeout(() => (setClicked(false)), 500);
  }, [clicked]);

  const onClick = (event) => {
    if (clickAction) {
      clickAction("on ma cliqué dessus");
    }
    setButtonClass(`${btnStyle.Button} ${btnStyle.danger}`);
    setClicked(true);
  };

  return (
    <button
      className={`${btnStyle.Button} ${clicked ? btnStyle.danger : "" }`}
      style={{ ...style, backgroundColor: bgColor }}
      data-testid="Button"
      type={type}
      onClick={onClickAction ?? onClick}
    >
      {children ?? value}
    </button>
  );
};

export default Button;
