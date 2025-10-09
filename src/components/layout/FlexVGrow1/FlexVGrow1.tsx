import React from 'react';
import style from './FlexVGrow1.module.css'

type FlexVGrow1Props = {
  children: string|React.ReactElement|Array<string|React.ReactElement>
}

const FlexVGrow1: React.FC<FlexVGrow1Props> = ({children}) => {
  return (
    <div className={style.FlexVGrow1} data-testid="FlexVGrow1">
      {children}
    </div>
  )
};

export default FlexVGrow1;