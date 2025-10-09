import React from "react";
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

  const onClick = (event) => {
    if (clickAction) {
      clickAction("on ma cliqué dessus");
    }
  };

  return (
    <button
      className={btnStyle.Button}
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
