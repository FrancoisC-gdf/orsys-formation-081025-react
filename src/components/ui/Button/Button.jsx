import React from "react";
import btnStyle from "./Button.module.css";

const Button = ({ children, style, bgColor, value, type = "button" }) => {
  return (
    <button
      className={btnStyle.Button}
      style={{ ...style, backgroundColor: bgColor }}
      data-testid="Button"
      type={type}
    >
      {children ?? value}
    </button>
  );
};

export default Button;
